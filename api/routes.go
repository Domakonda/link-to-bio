package main

import (
	"encoding/json"
	"log"
	"net/http"
)

func newRouter() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/profiles/{username}", getProfile)
	return mux
}

func getProfile(w http.ResponseWriter, r *http.Request) {
	profile, ok := find(r.PathValue("username"))
	if !ok {
		writeError(w, errProfileNotFound)
		return
	}
	writeJSON(w, http.StatusOK, profile)
}

// apiError is the only error shape clients see.
type apiError struct {
	status int
	code   string
}

var errProfileNotFound = apiError{http.StatusNotFound, "profile_not_found"}

func writeError(w http.ResponseWriter, e apiError) {
	writeJSON(w, e.status, map[string]string{"error": e.code})
}

func writeJSON(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(body); err != nil {
		log.Printf("write response: %v", err)
	}
}
