# Artisan strip photographs — PENDING

Figma node 699:3205 ("Container") holds four 320x200 tiles that could not be
exported: the Figma MCP account hit its Starter-plan call limit.

Expected files, in display order (left to right):

| # | Figma node | Layer name               | Suggested filename          |
| - | ---------- | ------------------------ | --------------------------- |
| 1 | 699:3206   | Artisan embroidering     | artisan-embroidering.png    |
| 2 | 699:3207   | Chikankari fabric detail | chikankari-fabric-detail.png|
| 3 | 699:3208   | Hands stitching          | hands-stitching.png         |
| 4 | 699:3209   | Thread spools            | thread-spools.png           |

Each renders at 320x200 with `object-cover`.

To finish: drop the files here, then set `image` for each entry in
`craftImages` (src/lib/home-content.ts) to `/images/craft/<filename>`.
The section renders a neutral placeholder while `image` is null.
