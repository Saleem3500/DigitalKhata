# Base URL Configuration Guide

## ✅ Created File: `src/config/baseurl.js`

I've created a centralized base URL configuration file at:
**`d:\Index\viteadmin\src\config\baseurl.js`**

This file contains your API base URL that you can easily change when deploying to different environments.

## 📝 How to Use It

### Step 1: Import the BASE_URL in your components

At the top of any component where you make API calls, add this import:

```javascript
import BASE_URL from '../config/baseurl';
```

### Step 2: Use it in your API calls

Replace hardcoded URLs like this:

```javascript
// ❌ OLD WAY (hardcoded)
const API_BASE = "http://localhost:5000/api";
const response = await fetch("http://localhost:5000/api/records");
```

With this:

```javascript
// ✅ NEW WAY (centralized)
import BASE_URL from '../config/baseurl';

const API_BASE = BASE_URL;
const response = await fetch(`${BASE_URL}/records`);
```

## 🔧 Example: Update Your Components

### For `Detail.jsx`:

```javascript
// At the top of the file, add this import
import BASE_URL from '../config/baseurl';

// Then use it in your component
const Detail = () => {
  const API_BASE = BASE_URL; // Use the imported value
  
  // Your existing code...
  const fetchRecords = async () => {
    const response = await fetch(`${API_BASE}/records`);
    // ...
  };
}
```

### For `TransactionDetail.jsx`:

```javascript
// At the top of the file, add this import
import BASE_URL from '../config/baseurl';

// Then use it in your component
const TransactionsPage = () => {
  const API_BASE = BASE_URL; // Use the imported value
  
  // Your existing code...
  const recordResponse = await axios.get(`${API_BASE}/records/${recordId}`);
}
```

## 🚀 When You Deploy to Production

Simply edit the `baseurl.js` file and change one line:

```javascript
// For development
const BASE_URL = "http://localhost:5000/api";

// For production - just uncomment this and comment the dev line
// const BASE_URL = "https://your-production-domain.com/api";

export default BASE_URL;
```

## 💡 Benefits

✅ **Easy to maintain**: Change URL in ONE place instead of multiple files
✅ **Less error-prone**: No risk of forgetting to update a URL somewhere
✅ **Professional**: This is how real developers manage configurations
✅ **Scalable**: Easy to add more environments (staging, testing, etc.)

## 📍 Files to Update

You currently have hardcoded URLs in these files:
- `src/components/Detail.jsx` (line 23)
- `src/components/TransactionDetail.jsx` (line 26)

Just add the import at the top and change:
```javascript
const API_BASE = "http://localhost:5000/api";
```
to:
```javascript
import BASE_URL from '../config/baseurl';
// ... later in the component
const API_BASE = BASE_URL;
```

---

## ⚡ Quick Start

1. ✅ `baseurl.js` file is already created in `src/config/`
2. Add the import to your components
3. Replace hardcoded URLs with `BASE_URL`
4. That's it! Now you can easily switch between development and production URLs
