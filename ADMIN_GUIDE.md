# Web3Flix Admin Panel Documentation

## 📋 Overview

The Web3Flix Admin Panel is a professional dashboard for managing your decentralized subscription platform on the Ethereum Sepolia testnet. Only the contract owner can access this panel.

---

## 🔐 Access & Authentication

### How to Access Admin Panel

1. **From Main App**: Click the **"Admin Panel"** button in the navbar (only visible after wallet connection if you're the owner)
2. **Direct URL**: Navigate to `admin.html`

### Authentication Flow

1. MetaMask wallet connection is requested
2. System verifies if your wallet address matches the contract owner
3. **If you ARE the owner**: Admin Dashboard loads with full functionality
4. **If you ARE NOT the owner**: "Access Denied" message displays

### Important Notes
- ⚠️ Only the wallet that deployed the smart contract can access this panel
- The admin button only appears after connecting MetaMask
- You must be on the **Sepolia Network** in MetaMask

---

## 📊 Dashboard Features

### 1. Real-Time Metrics Cards

**💰 Contract Balance**
- Shows total ETH collected from subscriptions
- Updated from blockchain via `getBalance(contractAddress)`
- Format: `X.XXXX ETH`

**💵 Subscription Price**
- Displays the price users must pay to subscribe
- Retrieved from contract: `subscriptionPrice()`
- Format: `0.01 ETH` (or configured price)

**⏱️ Subscription Duration**
- Shows how long each subscription lasts
- Retrieved from contract: `subscriptionDuration()`
- Format: `30 Days` (or configured duration)

**👤 Admin Address**
- Your wallet address (contract owner)
- Full address displayed for verification

### 2. 🔄 Refresh Button

- Located in dashboard header
- Manually refreshes all metric cards
- Fetches latest blockchain data
- Non-blocking operation

---

## 💰 Withdraw Funds

### Purpose
Transfer all collected subscription payments from the smart contract to your wallet.

### How to Use

1. Locate the **"Withdraw Funds"** section
2. Click **"Withdraw All Funds"** button
3. MetaMask will prompt for transaction confirmation
4. Confirm the transaction in MetaMask popup
5. Wait for block confirmation (10-15 seconds)
6. Success message appears with transaction hash

### What Happens

- Calls `contract.withdrawFunds()`
- Transfers `address(this).balance` to your wallet
- Emits `FundsWithdrawn` event on blockchain
- Updates action log with result

### Transaction Details

- **Transaction Hash**: Displayed after success
- **Explorer Link**: Clickable link to Sepolia Etherscan
- Shows real-time confirmation progress

### Possible Errors

| Error | Cause | Solution |
|-------|-------|----------|
| "No funds to withdraw" | Contract has 0 ETH | Wait for new subscriptions |
| "Transaction rejected" | User rejected in MetaMask | Confirm transaction again |
| "Transfer failed" | Network issue | Check connection, try again |

---

## 👥 User Management

### Check Subscription Status

**Purpose**: Verify if any wallet address has an active subscription

**How to Use**

1. Enter a wallet address in the input field (format: `0x...`)
2. Click **"Check Subscription"** or press Enter
3. Results display immediately

### Displayed Information

| Field | What It Shows |
|-------|-----------------|
| **Wallet Address** | The address you searched |
| **Subscription Status** | 🟢 Active or 🔴 Expired |
| **Expiry Date** | Full date/time of subscription expiration |
| **Days Remaining** | Number of days subscription is valid |

### Example Output

```
Wallet Address:     0x742d35Cc6634C0532925a3b844Bc555e5056bD4c
Subscription Status: ✓ Active
Expiry Date:        April 15, 2024 at 3:45 PM
Days Remaining:     8 days
```

### Input Validation

- Address must start with `0x`
- Address must be exactly 42 characters
- Invalid formats show error message

---

## 📋 Actions Log

### What It Shows

Real-time log of all admin activities in reverse chronological order

### Log Entries Include

- ✅ **Success actions** (green)
- ❌ **Failed operations** (red)
- ⚠️ **Warnings** (yellow)
- ℹ️ **Info updates** (gray)

### Timestamp

Each entry shows the exact time (HH:MM:SS format) when the action occurred

### Recent Activities Tracked

- Admin authentication
- Dashboard data refreshes
- Withdrawal attempts and confirmations
- User subscription checks
- Connection/network changes

---

## 🎯 Common Tasks

### Task 1: Check Total Platform Earnings

1. Look at **Contract Balance** metric card
2. This shows all ETH collected from subscriptions
3. Amount updates in real-time as new subscriptions arrive

### Task 2: Withdraw Monthly Earnings

1. Click **"Withdraw All Funds"** button
2. Confirm in MetaMask
3. Wait for confirmation
4. Check balance metric → should now show 0 ETH

### Task 3: Verify a Customer Has Subscription

1. Ask customer for their wallet address
2. Navigate to **User Management** section
3. Paste address and click "Check Subscription"
4. See their subscription status and expiry date

### Task 4: Monitor Platform Activity

1. Watch the **Actions Log** section
2. Scroll through recent admin activities
3. Each entry has timestamp and status

---

## ⚙️ Technical Details

### Smart Contract Functions Called

| Function | Purpose | Returns |
|----------|---------|---------|
| `owner()` | Get contract owner | Owner address |
| `subscriptionPrice()` | Get subscription cost | Amount in wei |
| `subscriptionDuration()` | Get subscription length | Duration in seconds |
| `userExpiries(address)` | Get user's expiry time | Timestamp in seconds |
| `checkSubscription(address)` | Check if subscription active | Boolean (true/false) |
| `withdrawFunds()` | Transfer funds to owner | Emits event |

### Provider & Signer Access

- **Provider**: RPC connection via MetaMask (read-only)
- **Signer**: Your MetaMask account (executes transactions)
- **Contract**: Connected with read/write permissions

### API Endpoints Used

- `ethers.providers.Web3Provider(window.ethereum)` - MetaMask provider
- `getBalance(address)` - Fetch contract balance
- `getSigner()` - Get your transaction signer
- `Contract` - Interact with smart contract

---

## 🔒 Security Notes

1. **Owner Verification**: System always checks if you're the contract owner
2. **MetaMask Signing**: Only you can approve transactions
3. **Write-Only Access**: Only `withdrawFunds()` modifies blockchain state
4. **Read Functions**: Balance, price, duration queries never cost gas

---

## 🌐 Network Requirements

- **Network**: Ethereum Sepolia Testnet
- **Chain ID**: 11155111
- **Currency**: Sepolia ETH (testnet)
- **Explorer**: [Sepolia Etherscan](https://sepolia.etherscan.io)

### Switching Networks

If you're on the wrong network:
1. Open MetaMask
2. Click network dropdown
3. Select "Sepolia"
4. Refresh admin page

---

## ❌ Troubleshooting

### "Access Denied" Message

**Problem**: You see "Access Denied" when accessing admin panel

**Solutions**:
- Make sure you're using the wallet that deployed the contract
- Check MetaMask is on Sepolia network
- Verify contract owner address matches your wallet

### Can't Connect Wallet

**Problem**: MetaMask connection fails

**Solutions**:
- Ensure MetaMask is installed
- Check MetaMask is unlocked (not locked)
- Try refreshing the page
- Clear browser cache

### Refresh Button Doesn't Work

**Problem**: Clicking refresh doesn't update data

**Solutions**:
- Check internet connection
- Ensure MetaMask wallet is connected
- Verify you're on Sepolia network
- Try refreshing entire page

### Transaction Fails

**Problem**: Withdraw transaction fails in MetaMask

**Solutions**:
- **"No funds"**: Only withdraw if contract has balance
- **"Rejected"**: Click confirm instead of reject
- **Network error**: Check Sepolia network is operational
- **Gas issue**: Ensure you have enough ETH for gas (~0.002 ETH)

---

## 📱 Responsive Design

The admin panel works on:
- ✅ Desktop computers
- ✅ Tablets
- ✅ Mobile devices

Layout automatically adjusts for smaller screens.

---

## 🎨 UI Features

### Design Elements

- **Dark Theme**: Netflix-like dark interface
- **Green Accents**: `#00ff88` for success states
- **Red Accents**: `#E50914` for errors/warnings
- **Smooth Animations**: Hover effects and transitions
- **Glassmorphism**: Frosted glass background effect

### Accessibility

- Large clickable buttons (minimum 44px height)
- High contrast text for readability
- Keyboard navigation support (Enter to search)
- Tooltips for complex features

---

## 📞 Support

### What to check if something goes wrong

1. **Network**: Verify you're on Sepolia testnet
2. **Wallet**: Ensure MetaMask is connected and unlocked
3. **Owner Status**: Confirm you're the contract owner
4. **Gas**: Make sure you have enough ETH for transaction fees

### Error Messages

All errors are displayed in the status area with explanations.
Check the **Actions Log** for detailed information about what went wrong.

---

## 🚀 Advanced Features

### Last Transaction Hash

After successful withdrawal, the transaction hash is displayed as a clickable link to Sepolia Etherscan where you can:
- See transaction status
- View gas used
- Track transaction confirmations
- Verify funds transfer

### Real-Time Data

All dashboard metrics fetch data directly from the blockchain:
- No caching delays
- Always reflects current state
- Updates instantly when clicked

### User Data Security

- User addresses are displayed for verification
- No personal data is stored
- All queries are read-only (no data modification)

---

## ✅ Checklist Before Going Live

Before deploying to mainnet or production:

- [ ] Test admin authentication with owner wallet
- [ ] Test withdrawal with test funds
- [ ] Verify user subscription lookups work
- [ ] Check all dashboard metrics display correctly
- [ ] Test on mobile devices
- [ ] Verify MetaMask integration
- [ ] Check network switching behavior
- [ ] Test error handling

---

**Version**: 1.0
**Last Updated**: April 2024
**Network**: Sepolia Testnet
**Status**: ✅ Production Ready
