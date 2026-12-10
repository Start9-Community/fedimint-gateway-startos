# Security Policy

This policy covers the Fedimint Gateway StartOS package: the code in this repository, any patches it
carries, and how it configures and runs Fedimint Gateway. A vulnerability in Fedimint Gateway itself belongs
with its upstream project; follow upstream's own security policy:
https://github.com/fedimint/fedimint/blob/master/SECURITY.md

## Reporting a vulnerability

Email your report privately, never in a public issue, pull request or discussion:

- Email: security@fedimint.org (forwards to the fedimint maintainers)

If the report is sensitive, encrypt it with PGP. Mail sent to security@fedimint.org goes to both
maintainers, so encrypt to both keys:

| Maintainer | Email | Key fingerprint |
| --- | --- | --- |
| dpc | `dpc@dpc.pw` | `23B8 147B 42EB 74CB 801F F76F 930E AF17 AB8F F29C` |
| elsirion | `elsirion@protonmail.com` | `B3CD FF6F 6D4B 2BE9 EA8B 0020 B300 5E57 1AA3 14DA` |

Both keys are hosted on the Proton Mail key server. To fetch them:

```sh
gpg --fetch-keys 'https://api.protonmail.ch/pks/lookup?op=get&search=dpc@dpc.pw'
gpg --fetch-keys 'https://api.protonmail.ch/pks/lookup?op=get&search=elsirion@protonmail.com'
```

Check the fingerprints against the table above before you use the keys.

Include:

- The package version exactly as StartOS shows it, such as `1.2.3:0`.
- What an attacker gains, and what access they need to start.
- Steps to reproduce, ideally from a fresh install.
- Whether you want credit in the release notes, and the name to use.
