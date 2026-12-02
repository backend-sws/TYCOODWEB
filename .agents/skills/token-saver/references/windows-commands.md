# Windows PowerShell Token-Saving Commands

Use concise commands that return only matching paths or lines:

```powershell
# Find symbol occurrences across src/ without reading whole files
Select-String -Path "src\**\*" -Pattern "constructMetadata" -SimpleMatch

# List directory structure concisely
Get-ChildItem -Recurse -File src | Select-Object -ExpandProperty FullName

# Fast type check without emitting build artifacts
npx tsc --noEmit

# Lint only modified files during iteration
npx eslint src/app/page.tsx

# Full production check once at task completion
npm run build
```
