#!/usr/bin/env bash
# Finishes a Hugo build (public/) for GitHub Pages, which serves files as they
# are: no Worker runs in front of them. Run by .github/workflows/pages.yml.
#
#   tools/pages-finish.sh <public dir> <commit>
#
# What the Worker (src/worker.js) did for the site, done here as files:
#   - The store's developer page lives on developer.dekiengine.com, still
#     served by the Worker: Pages cannot send the header that stops other
#     sites framing it, and it is the one origin the store's API answers. Its
#     address here becomes a page that sends the visitor there.
#   - /modules/* was the old address of /packages/*: each package page gets a
#     page at its old address that sends the visitor to the new one.
set -euo pipefail

public="${1:?public dir}"
commit="${2:-unknown}"
developer='https://developer.dekiengine.com'

# A page that sends the visitor to $1, keeping any query and fragment.
redirect_page() {
  local to="$1"
  cat <<EOF
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting</title>
<link rel="canonical" href="$to">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=$to">
<script>location.replace("$to" + location.search + location.hash)</script>
</head>
<body><a href="$to">$to</a></body>
</html>
EOF
}

# The commit that is live, which the IndexNow workflow waits for.
echo "$commit" > "$public/version.txt"

# Cloudflare's header rules mean nothing to Pages, and would be served as a file.
rm -f "$public/_headers"

# The developer page, in each language.
for lang in '' ja/ ko/ zh/; do
  dir="$public/${lang}store/developer"
  if [ -f "$dir/index.html" ]; then
    redirect_page "$developer/${lang}store/developer/" > "$dir/index.html"
  fi
done

# /modules/... to /packages/...
if [ -d "$public/packages" ]; then
  (cd "$public/packages" && find . -name index.html) | while read -r page; do
    rel="${page#./}"
    rel="${rel%index.html}"
    mkdir -p "$public/modules/$rel"
    redirect_page "/packages/$rel" > "$public/modules/${rel}index.html"
  done
fi

echo "Finished $public for Pages at $commit"
