# ThePirateBay React Provider

---
*[This documentation is currently in progress. **The codebase is also in a post-rewrite, pre-bugfix state.** Thank you for being patient!]*


### Installation
```
npm i ppajer/thepiratebay-react
```

### Usage

```
<ThePirateBayProvider>
  <App />
</ThePirateBayProvider>

const client = useThePirateBay();
const res = await client.search('hello');
```
