bopac
=====


Presentation
------------

*bopac* is a CLI for creating *boilerplates*. It spins a Web-UI to configure the *boilerplates*.


Motivations
-----------

For boilerplate maintainers, the traditional approach with `npm init` requires template files like *handlebars*, that are not easy to maintain because commands like `npm update --save` doesn't work on those template files. Keeping the boilerplate update to date with the newest dependency versions requires cumbersome manual editing.
At the opposite, the *BoPa* approach is based on a reference repository easy to maintain and a recipe that lists the files of the boilerplate and enables renaming of file-names and file-contents.

For boilerplate users, the web-UI provides more comfort for the understanding and selection of the configuration of the boilerplate. Usually `npm init` asks some questions one after the other to configure the boilerplate, without overview and without simple way to change previous settings.


Alternatives
------------

- [plop](https://plopjs.com/) - [src](https://github.com/plopjs/plop)
- [projen](https://projen.io/docs/quick-starts/nodejs/hello-world/) - [src](https://github.com/projen/projen)
- [simple-scaffold](https://chenasraf.github.io/simple-scaffold/) - [src](https://github.com/chenasraf/simple-scaffold)
- [yeoman](http://yeoman.io/) - [src](https://github.com/yeoman/yo)
- [degit](https://www.npmjs.com/package/degit) - [src](https://github.com/Rich-Harris/degit)

Those solutions are templates and cli based, well adapted for developers.
*Bopa* with its Web-UI eases the usage. Templates are replaced by reference projects, which ease the maintenance.


Links
-----

- [bopa-ui](https://charlyoleg2.github.io/bopa_mono/) : public instance of the UI
- [sources](https://github.com/charlyoleg2/bopa_mono) : git-repository
- [pkg](https://www.npmjs.com/package/bopac) : cli as npm-package


Usage
-----

The CLI *bopac* is not intended to be installed. Just use the latest version directly with *npx*.

```bash
npx bopac@latest
```

Or preselect the boilerplate recipe

```bash
npx bopac@latest --help
npx bopac@latest --url=https://github.com/charlyoleg2/bopa_mono/pkg/bopa-lib/recipe/parame99_mono.json
npx bopac@latest --file=path/to/parame99_mono.json
npx bopac@latest --select=parame99_mono.json
```

Current Working Directory Pitfall
---------------------------------

When using the command `npx bopac`, the boilerplate is written in the *current working directory*. Usually `npx` set the *current working directory* to the directory where the command `npx bopac` is run.

This works as expected in the following situations:
- not in a npm-package
- in a standalone npm-package
- in a sub-directory of the top-package of a mono-repo.

But if you are in a sub-directory of a sub-package of a mono-repo, the top-directory of the sub-package is considered as the *current working directory*. This is an observation. I don't know the justification. This might be a bug of *npx*.


Prerequisite
------------

- [node](https://nodejs.org) version 24.0.0 or higher
- [npm](https://docs.npmjs.com/cli/v11/commands/npm) version 12.0.0 or higher


Development
-----------

```bash
git clone https://github.com/charlyoleg2/bopa_mono
cd bopa_mono
npm install
npm run ci
npm -w bopac run run
```

