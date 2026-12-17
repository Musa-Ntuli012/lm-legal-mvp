# Local install troubleshooting

This page covers dependency installation problems, mainly on Windows. It does not change application behaviour.

## Argon2 fails to install on Windows

`npm ci` may stop with output similar to this:

```text
npm error path ...\node_modules\argon2
npm error command failed
npm error command C:\WINDOWS\system32\cmd.exe /d /s /c cross-env ZERO_AR_DATE=1 node-gyp-build
npm error gyp ERR! find VS  - missing any Windows SDK
npm error gyp ERR! find VS  could not find a version of Visual Studio 2017 or newer to use
npm error gyp ERR! configure error
```

The project hashes passwords with Argon2id through the native `argon2` package. That package ships prebuilt binaries for common platforms and downloads or loads them during install. When a matching prebuilt binary is not available for the current operating system, chip architecture, or Node.js version, npm falls back to compiling the module from C source. That fallback needs a complete C++ build toolchain on Windows. If the toolchain is incomplete, the install fails.

The log above shows an installed Visual Studio Build Tools copy that reports `missing any Windows SDK`. A partial toolchain cannot compile the module.

### First, identify your runtime

Run this in PowerShell and keep the output:

```powershell
node -p "process.platform + ' ' + process.arch + ' node ' + process.version"
```

Two results are common:

* `win32 x64` with a Node version other than 22
* `win32 arm64`

### Option 1: use Node.js 22 LTS for this project

The repository targets Node.js 22, and the lockfile and CI are validated against it.

```powershell
nvm install 22
nvm use 22
node -v
```

If nvm for Windows is not installed, install Node.js 22 LTS from the official download page. Then remove the installed modules and reinstall:

```powershell
Remove-Item -Recurse -Force node_modules
npm cache clean --force
npm ci
```

The repository contains a `.nvmrc` file with `22`, so `nvm use` picks the right version in the project directory.

### Option 2: install a complete C++ build toolchain

Use this when you must stay on a newer Node.js release, or when your machine is Windows on ARM, which has fewer prebuilt binaries available.

1. Open the Visual Studio Installer.
2. Modify the installed Build Tools product.
3. Select the workload named Desktop development with C++.
4. In the installation details, confirm that a Windows SDK is selected, for example Windows 11 SDK. The failing log explicitly reports a missing Windows SDK.
5. Install or modify, then restart the terminal.
6. Use Python 3.12 for node-gyp if the default Python is very new.
7. Reinstall:

```powershell
node -p "process.arch"
npm config set python C:\Python312\python.exe
Remove-Item -Recurse -Force node_modules
npm cache clean --force
npm ci
```

If the compile step still reports that it cannot find Visual Studio, run the install from a Developer PowerShell for Visual Studio window, which sets the needed environment variables.

### Option 3: develop inside Linux

If Windows toolchain problems keep blocking local work, run the project in WSL2 or a Linux container. Argon2 has prebuilt binaries for common Linux distributions, and the project already documents Linux shell commands.

```sh
npm ci
npm run check
npm test
```

Do not weaken password hashing, replace Argon2id with a different algorithm, or ignore install errors to get past this failure. The API must start with a working Argon2 implementation.

## Other install notes

* Use `npm ci` rather than `npm install` so the lockfile is respected.
* Keep `package-lock.json` in version control. Do not delete it to fix an install error.
* The entry `allowScripts` in `package.json` approves the reviewed install scripts for `argon2` and `esbuild`. Do not approve additional scripts without reviewing them.
* After a successful install, confirm the toolchain with `npm run check` and `npm test` before starting the API.
