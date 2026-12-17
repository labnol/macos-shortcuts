#!/bin/sh
# @raycast.schemaVersion 1
# @raycast.title Read Clipboard Image Text
# @raycast.author Amit Agarwal
# @raycast.authorURL https://x.com/labnol
# @raycast.mode silent
# @raycast.icon 📷
exec "$(dirname "$0")/media/utility" ocr
