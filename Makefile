# Collection of built games (dist output only). Each game lives in its own folder.
#   make add GAME=amoeba-beat DIST=../amoeba-beat/dist   copy a game's dist in
#   make index                                           rebuild the landing page
#   make sync                                            rebase onto every remote's main (CI publishes there too)
#   make publish                                         sync + index + commit + push to every remote
SHELL := /bin/sh

.PHONY: add index sync publish status

add:
	@test -n "$(GAME)" -a -d "$(DIST)" || { echo "usage: make add GAME=name DIST=path/to/dist"; exit 1; }
	@test -f "$(DIST)/index.html" || { echo "$(DIST)/index.html missing"; exit 1; }
	rm -rf "$(GAME)" && mkdir -p "$(GAME)" && cp -R "$(DIST)/." "$(GAME)/"
	@$(MAKE) --no-print-directory index

index:
	@sh tools/index.sh > index.html && echo "index.html rebuilt"

status:
	@git status --short; git remote -v

sync:
	@for r in $$(git remote); do echo "pull <- $$r"; git pull -q --rebase --autostash $$r main || exit 1; done

publish: sync index
	git add -A
	@git diff --cached --quiet && echo "nothing to commit" || git commit -q -m "update games"
	@for r in $$(git remote); do echo "push -> $$r"; git push $$r HEAD:main || exit 1; done
