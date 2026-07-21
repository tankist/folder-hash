# Folder Hash Action

The action can help you get folder hash, you can use it to generate a cache key, etc...

## Feature

- support multiple folders

## Inputs

### `path`

**Required** A list of files, directories, and wildcard patterns to cache and restore. See [`@actions/glob`](https://github.com/actions/toolkit/tree/master/packages/glob) for supported patterns.

## Outputs

### `hash`

The hash calculated by folder

## Example usage

```yaml
uses: theowenyoung/folder-hash@v4
with:
  path: |
    .cache
    public
```
