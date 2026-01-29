package main

import (
	"log"
	"net/http"
	"os"
	"path/filepath"
)

func main() {
	// Base directory to serve files from
	srcDir := "./src"

	fs := http.FileServer(http.Dir(srcDir))

	// Serve static files normally
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		// Full path on disk
		path := filepath.Join(srcDir, r.URL.Path)

		// Check if file exists
		if _, err := os.Stat(path); os.IsNotExist(err) {
			// File doesn't exist → fallback to index.html
			http.ServeFile(w, r, filepath.Join(srcDir, "index.html"))
			return
		}

		// File exists → serve normally
		fs.ServeHTTP(w, r)
	})

	log.Println("Serving on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
