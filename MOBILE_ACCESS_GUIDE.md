# 📱 How to Access Your App on Mobile

## ✅ Configuration Complete!

I've updated all the necessary files to allow mobile access. Here's what was changed:

### Files Updated:
1. ✅ `src/config/baseurl.js` - Updated to use network IP
2. ✅ `vite.config.js` - Configured to accept network connections
3. ✅ `nodebackend/server.js` - Configured to accept network connections

---

## 🚀 How to Run Your App on Mobile

### Step 1: Start the Backend Server

Open a terminal in `d:\Index\nodebackend` and run:

```bash
node server.js
```

You should see:
```
Server is running on http://localhost:5000
Network access: http://192.168.100.192:5000
```

### Step 2: Start the Frontend (Vite)

Open another terminal in `d:\Index\viteadmin` and run:

```bash
npm run dev
```

You should see something like:
```
  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.100.192:5173/
```

### Step 3: Access from Mobile

On your mobile phone (connected to the SAME WiFi network):

**Open your browser and go to:**
```
http://192.168.100.192:5173
```

⚠️ **IMPORTANT:** 
- Don't add `/api` at the end!
- Access: `http://192.168.100.192:5173` (Frontend)
- NOT: `http://192.168.100.192:5173/api` ❌

The frontend will automatically connect to the backend API at `http://192.168.100.192:5000/api`

---

## 🔥 Troubleshooting

### If it doesn't work:

1. **Check Firewall**
   - Windows Firewall might be blocking connections
   - Allow Node.js and Vite through firewall

2. **Verify Same Network**
   - Make sure mobile and computer are on the SAME WiFi network

3. **Check IP Address**
   - Your IP might have changed
   - Run this in terminal to check: `ipconfig` (look for IPv4 Address)
   - Update `baseurl.js` if IP changed

4. **Check Both Servers are Running**
   - Backend on port 5000
   - Frontend on port 5173

---

## 📝 Quick Commands Reference

**Backend:**
```bash
cd d:\Index\nodebackend
node server.js
```

**Frontend:**
```bash
cd d:\Index\viteadmin
npm run dev
```

**Check your IP:**
```bash
ipconfig
```
(Look for "IPv4 Address" under your WiFi adapter)

---

## 🎯 Summary

- **On Computer (Development):** `http://localhost:5173`
- **On Mobile (Same Network):** `http://192.168.100.192:5173`
- **Backend API:** Automatically connects to `http://192.168.100.192:5000/api`

That's it! Your app should now be accessible on mobile! 🎉
