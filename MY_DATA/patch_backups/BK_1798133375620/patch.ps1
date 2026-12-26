# 1. שמירת קובץ הסודות המקומי בצד לפני סנכרון מלא מ-GitHub
Copy-Item "MY_DATA\SECRETS.json" "MY_DATA\_secrets_keep.json" -Force -ErrorAction SilentlyContinue

# 2. משיכת הגרסה העדכנית ביותר מענף stable-v2-org (זהה לענן!)
git fetch origin stable-v2-org
git reset --hard origin/stable-v2-org

# 3. החזרת קובץ הסודות המקומי למקומו
if (Test-Path "MY_DATA\_secrets_keep.json") {
  Move-Item "MY_DATA\_secrets_keep.json" "MY_DATA\SECRETS.json" -Force
}
Write-Output "LOCAL SYNCED 100% TO CLOUD (stable-v2-org)!"
