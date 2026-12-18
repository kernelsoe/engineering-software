# Update

Use when asked to reconcile an installed collection with a reviewed new source revision. Keep edits within installed documentation and opted-in skills. Leave changes uncommitted.

1. Read the baseline and path mappings in the target AGENTS.md. Resolve old and new sources to exact commits or retained snapshots. Version comments identify file origins and may differ across files.
2. Read both trees without switching branches. For Git sources use git show with the revision and file path. A shallow clone may lack the old revision. If unavailable, use a retained snapshot or request the missing source. Offer a comparison of current files with the new source, but defer automatic merging and baseline advancement.
3. Compare old source, installed copy and new source by section. Apply independent upstream edits and retain local changes. For overlapping edits, show the conflict and request a decision. Preserve local instructions, facts, preferences, imports and path mappings.
4. Offer new files. Respect previous omissions. Confirm removals before deleting anything. Flag changes to safeguards and obtain human resolution of conflicting policies or prior exceptions.
5. Check links, imports and the resulting diff. Advance the installation baseline only after all conflicts are resolved and omissions recorded. Keep file markers consistent with the adopted source files. If a partial update leaves files on different revisions, record each applied revision separately for the next comparison.
6. Report applied changes, retained customizations, unresolved conflicts and the resulting baseline. Do not commit or push.
