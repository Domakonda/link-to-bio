// Profile shapes and content. The copy comes from spec/02-my-profile.md.
package main

type Profile struct {
	Username string  `json:"username"`
	Name     string  `json:"name"`
	Bio      string  `json:"bio"`
	Groups   []Group `json:"groups"`
}

type Group struct {
	ID     string `json:"id"`
	Title  string `json:"title"`
	Layout Layout `json:"layout"`
	Links  []Link `json:"links"`
}

type Layout string

const (
	LayoutFeatured Layout = "featured"
	LayoutCards    Layout = "cards"
	LayoutPills    Layout = "pills"
)

// Link encodes a nil Description or PriceUSD as JSON null.
type Link struct {
	ID          string  `json:"id"`
	Title       string  `json:"title"`
	Description *string `json:"description"`
	PriceUSD    *uint32 `json:"price_usd"`
	URL         string  `json:"url"`
}

func find(username string) (*Profile, bool) {
	if username == domakonda.Username {
		return &domakonda, true
	}
	return nil, false
}

func project(id, title, url, description string) Link {
	return Link{ID: id, Title: title, Description: &description, URL: url}
}

func social(id, title, url string) Link {
	return Link{ID: id, Title: title, URL: url}
}

var domakonda = Profile{
	Username: "domakonda",
	Name:     "Aravind Domakonda",
	Bio:      "Engineer building AI agents, RAG systems and data pipelines.",
	Groups: []Group{
		{
			ID:     "featured",
			Title:  "Featured project",
			Layout: LayoutFeatured,
			Links: []Link{
				project(
					"rag-vs-context",
					"RAG vs Full Context",
					"https://github.com/Domakonda/rag-vs-context-poc",
					"A local chat app that answers the same question with RAG and with full context, side by side.",
				),
			},
		},
		{
			ID:     "projects",
			Title:  "Projects",
			Layout: LayoutCards,
			Links: []Link{
				project(
					"icm-architect",
					"ICM Architect",
					"https://github.com/Domakonda/icm-architect",
					"An agent skill that turns a process, idea or problem into an ICM workspace, where the folders are the agent architecture.",
				),
				project(
					"second-brain",
					"Second Brain with Claude Code",
					"https://github.com/Domakonda/second-brain-workshop",
					"An LLM wiki for three companies: one core, two doors.",
				),
				project(
					"snowflake-replication",
					"Metadata-Driven Replication to Snowflake",
					"https://github.com/Domakonda/metadata-driven-replication-snowflake",
					"A pattern library that replicates many vendor feeds into Snowflake without a pipeline per vendor.",
				),
			},
		},
		{
			ID:     "social",
			Title:  "Find me online",
			Layout: LayoutPills,
			Links: []Link{
				social("github", "GitHub", "https://github.com/Domakonda"),
			},
		},
	},
}
