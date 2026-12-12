package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"reflect"
	"testing"
)

func request(t *testing.T, method, path string) *httptest.ResponseRecorder {
	t.Helper()
	rec := httptest.NewRecorder()
	newRouter().ServeHTTP(rec, httptest.NewRequest(method, path, nil))
	return rec
}

func getJSON(t *testing.T, path string) (int, any) {
	t.Helper()
	rec := request(t, http.MethodGet, path)
	var body any
	if err := json.Unmarshal(rec.Body.Bytes(), &body); err != nil {
		t.Fatalf("decode %s: %v", rec.Body.String(), err)
	}
	return rec.Code, body
}

type wireLink struct {
	ID          string   `json:"id"`
	Description *string  `json:"description"`
	PriceUSD    *float64 `json:"price_usd"`
	URL         string   `json:"url"`
}

type wireGroup struct {
	ID    string     `json:"id"`
	Links []wireLink `json:"links"`
}

func groups(t *testing.T) []wireGroup {
	t.Helper()
	rec := request(t, http.MethodGet, "/api/profiles/domakonda")
	var body struct{ Groups []wireGroup }
	if err := json.Unmarshal(rec.Body.Bytes(), &body); err != nil {
		t.Fatal(err)
	}
	return body.Groups
}

func TestA1ProfileMatchesFixture(t *testing.T) {
	raw, err := os.ReadFile("tests/fixtures/profile.json")
	if err != nil {
		t.Fatal(err)
	}
	var fixture any
	if err := json.Unmarshal(raw, &fixture); err != nil {
		t.Fatal(err)
	}
	rec := request(t, http.MethodGet, "/api/profiles/domakonda")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d", rec.Code)
	}
	if ct := rec.Header().Get("Content-Type"); ct != "application/json" {
		t.Fatalf("content type = %q", ct)
	}
	_, profile := getJSON(t, "/api/profiles/domakonda")
	if !reflect.DeepEqual(profile, fixture) {
		t.Fatalf("profile does not match fixture:\n%v", profile)
	}
}

func TestA2GroupsAreInOrderWithExpectedLinkCounts(t *testing.T) {
	type summary struct {
		id    string
		links int
	}
	var got []summary
	for _, g := range groups(t) {
		got = append(got, summary{g.ID, len(g.Links)})
	}
	want := []summary{{"featured", 1}, {"projects", 3}, {"social", 1}}
	if !reflect.DeepEqual(got, want) {
		t.Fatalf("got %v, want %v", got, want)
	}
}

func TestA3LinkIDsAndURLsAreUniqueAndHTTPS(t *testing.T) {
	ids, urls := map[string]bool{}, map[string]bool{}
	for _, g := range groups(t) {
		for _, link := range g.Links {
			if ids[link.ID] || urls[link.URL] {
				t.Errorf("duplicate link %+v", link)
			}
			ids[link.ID], urls[link.URL] = true, true
			u, err := url.Parse(link.URL)
			if err != nil || u.Scheme != "https" || u.Host == "" {
				t.Errorf("bad URL %q", link.URL)
			}
		}
	}
}

func TestA4OnlyProjectsHaveADescriptionAndNoLinkHasAPrice(t *testing.T) {
	for _, g := range groups(t) {
		isProject := g.ID != "social"
		for _, link := range g.Links {
			if (link.Description != nil) != isProject {
				t.Errorf("%s: description = %v", link.ID, link.Description)
			}
			if link.PriceUSD != nil {
				t.Errorf("%s: unexpected price %v", link.ID, *link.PriceUSD)
			}
		}
	}
}

func TestA5UnknownUsernameIsNotFound(t *testing.T) {
	for _, name := range []string{"nobody", "learnwithparam"} {
		status, body := getJSON(t, "/api/profiles/"+name)
		want := map[string]any{"error": "profile_not_found"}
		if status != http.StatusNotFound || !reflect.DeepEqual(body, want) {
			t.Errorf("%s: got %d %v", name, status, body)
		}
	}
}

func TestA6OtherMethodsAreNotAllowed(t *testing.T) {
	if rec := request(t, http.MethodPost, "/api/profiles/domakonda"); rec.Code != http.StatusMethodNotAllowed {
		t.Fatalf("status = %d", rec.Code)
	}
}
