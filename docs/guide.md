---
tags:
  - Meta
---

# Writing guide

A cheat sheet for the formatting this site supports. Copy what you need.

## Adding a page

1. Create a `.md` file in the matching folder, e.g. `docs/ml/gradient-boosting.md`.
2. Start it with a `# Title`. The page shows up in the sidebar automatically.
3. Commit and push to `main`. The site rebuilds in about a minute.

To add a whole new section, create a folder with an `index.md` and add it to `docs/.nav.yml`.

## Question & answer blocks

Collapsed by default, so you can quiz yourself:

```markdown
??? question "What is the difference between L1 and L2 regularisation?"
    L1 adds \(\lambda \sum |w_i|\) and drives weights to exactly zero (sparse).
    L2 adds \(\lambda \sum w_i^2\) and shrinks weights smoothly.
```

??? question "What is the difference between L1 and L2 regularisation?"
    L1 adds \(\lambda \sum |w_i|\) and drives weights to exactly zero (sparse).
    L2 adds \(\lambda \sum w_i^2\) and shrinks weights smoothly.

Use `???+` to start a block expanded, and `!!!` for a block that can't be collapsed.

Other block types: `note`, `tip`, `warning`, `example`, `info`, `success`, `failure`, `quote`.

!!! tip "Interview tip"
    State your assumptions out loud before you start deriving.

## Math

Inline: `\(p(y \mid x)\)` → \(p(y \mid x)\)

Display:

```markdown
$$
\hat\beta = (X^\top X)^{-1} X^\top y
$$
```

$$
\hat\beta = (X^\top X)^{-1} X^\top y
$$

## Code

````markdown
```python
def sigmoid(z):
    return 1 / (1 + np.exp(-z))
```
````

```python
def sigmoid(z):
    return 1 / (1 + np.exp(-z))
```

## Tabs (e.g. several solutions)

```markdown
=== "Python"
    ```python
    sorted(nums)
    ```
=== "SQL"
    ```sql
    SELECT * FROM t ORDER BY x;
    ```
```

=== "Python"
    ```python
    sorted(nums)
    ```
=== "SQL"
    ```sql
    SELECT * FROM t ORDER BY x;
    ```

## Tables

```
| Metric    | Use when                        |
|-----------|---------------------------------|
| Precision | False positives are costly      |
| Recall    | False negatives are costly      |
| AUC       | You care about ranking quality  |
```

| Metric    | Use when                        |
|-----------|---------------------------------|
| Precision | False positives are costly      |
| Recall    | False negatives are costly      |
| AUC       | You care about ranking quality  |

## Diagrams

````markdown
```mermaid
graph LR
  Data --> Features --> Model --> Serving
```
````

```mermaid
graph LR
  Data --> Features --> Model --> Serving
```

## Tags

Add tags at the very top of a page. They show on the [Tags](tags.md) page:

```yaml
---
tags:
  - Machine Learning
  - Medium
---
```

## Icons and Emojis

- https://pictogrammers.com/library/mdi/
This is the full material- set with bigger previews. Take the name it shows, e.g. account-voice, and write it as :material-account-voice:. Your site supports these shortcode formats:
```
- Material Design Icons	:material-<name>:
- Font Awesome :fontawesome-<style>-<name>:
- Octicons (GitHub) :octicons-<name>-<size>:
- Simple Icons (brand logos) :simple-<name>:
- Regular emoji	:<name>:
```


## Other bits

- ==Highlight== with `==text==`, keys like ++ctrl+c++ with `++ctrl+c++`.
- Footnotes with `[^1]`.[^1]
- Task lists: `- [x] done` / `- [ ] todo`.

[^1]: Like this.
