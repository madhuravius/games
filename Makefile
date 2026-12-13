# Collection of built games (dist output only). Each game lives in its own folder.
#   make add GAME=amoeba-beat DIST=../amoeba-beat/dist   copy a game's dist in
#   make index                                           rebuild the landing page
#   make publish                                         index + commit + push to every remote
SHELL := /bin/sh

.PHONY: add index publish status

add:
	@test -n "$(GAME)" -a -d "$(DIST)" || { echo "usage: make add GAME=name DIST=path/to/dist"; exit 1; }
	@test -f "$(DIST)/index.html" || { echo "$(DIST)/index.html missing"; exit 1; }
	rm -rf "$(GAME)" && mkdir -p "$(GAME)" && cp -R "$(DIST)/." "$(GAME)/"
	@$(MAKE) --no-print-directory index

index:
	@sh tools/index.sh > index.html && echo "index.html rebuilt"

status:
	@git status --short; git remote -v

publish: index
	git add -A
	@git diff --cached --quiet && echo "nothing to commit" || git commit -q -m "update games"
	@for r in $$(git remote); do echo "push -> $$r"; git push $$r HEAD:main || exit 1; done
