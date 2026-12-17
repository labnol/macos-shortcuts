#!/bin/sh
# @raycast.schemaVersion 1
# @raycast.title Open Shortcut Studio
# @raycast.author Amit Agarwal
# @raycast.authorURL https://x.com/labnol
# @raycast.mode silent
# @raycast.icon ⌨️
exec /usr/bin/open -a "Google Chrome" "$(dirname "$0")/../shortcuts.html"
