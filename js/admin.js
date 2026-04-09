// ===== ADMIN PANEL JAVASCRIPT =====

let adminProvider, adminSigner, adminContract;
let currentAdminAddress = null;
let isAdmin = false;

function planIdToBytes(planId) {
    return ethers.utils.formatBytes32String(planId);
}

function formatPlanName(planId) {
    if (planId === "JIOHOTSTAR") return "JioHotstar";
    if (planId === "ZEE5") return "Zee5";
    return "Netflix";
}

function selectedAdminPlanId() {
    const input = document.getElementById("planIdInput");
    return input ? input.value : "NETFLIX";
}

function selectedUserPlanId() {
    const input = document.getElementById("userPlanSelect");
    return input ? input.value : "NETFLIX";
}

document.addEventListener("DOMContentLoaded", async function () {
    await initializeAdmin();
});

async function validateAdminContract() {
    try {
        const readOnly = new ethers.Contract(contractAddress, contractABI, adminProvider);
        await readOnly.getPlan(ethers.utils.formatBytes32String("NETFLIX"));
        return true;
    } catch (error) {
        console.error("Contract compatibility check failed:", error);
        return false;
    }
}

async function initializeAdmin() {
    try {
        if (!window.ethereum) {
            alert("Please install MetaMask to access the Admin Panel!");
            window.location.href = "index.html";
            return;
        }

        await window.ethereum.request({ method: "eth_requestAccounts" });
        adminProvider = new ethers.providers.Web3Provider(window.ethereum);
        adminSigner = adminProvider.getSigner();
        adminContract = new ethers.Contract(contractAddress, contractABI, adminSigner);

        const compatible = await validateAdminContract();
        if (!compatible) {
            alert("This contract address is not the new multi-app contract. Deploy updated Web3Subscription.sol and update contractAddress in js/app.js.");
            window.location.href = "index.html";
            return;
        }

        currentAdminAddress = await adminSigner.getAddress();

        document.getElementById("adminWalletAddress").innerText =
            currentAdminAddress.substring(0, 6) + "..." + currentAdminAddress.substring(38);

        await verifyAdminAccess();

        if (isAdmin) {
            await loadDashboardData();
            document.getElementById("adminDashboard").style.display = "block";
            addLogEntry("Admin authenticated successfully", "success");
        } else {
            document.getElementById("accessDenied").style.display = "flex";
            addLogEntry("Access denied - Not contract owner", "error");
        }

        bindPlanListeners();
    } catch (error) {
        console.error("Admin initialization error:", error);
        document.getElementById("accessDenied").style.display = "flex";
        addLogEntry("Connection failed", "error");
    }
}

function bindPlanListeners() {
    const planSelect = document.getElementById("planIdInput");
    if (planSelect) {
        planSelect.addEventListener("change", async () => {
            await loadDashboardData();
        });
    }
}

async function verifyAdminAccess() {
    try {
        const contractOwner = await adminContract.owner();
        isAdmin = currentAdminAddress.toLowerCase() === contractOwner.toLowerCase();
    } catch (error) {
        console.error("Error verifying admin access:", error);
        isAdmin = false;
    }
}

async function loadDashboardData() {
    try {
        const planId = selectedAdminPlanId();
        const planKey = planIdToBytes(planId);

        const balance = await adminProvider.getBalance(contractAddress);
        const balanceInETH = ethers.utils.formatEther(balance);
        document.getElementById("contractBalance").innerText = parseFloat(balanceInETH).toFixed(4) + " ETH";

        const plan = await adminContract.getPlan(planKey);
        const priceInETH = ethers.utils.formatEther(plan.price);
        const durationInDays = Math.floor(plan.duration / (24 * 60 * 60));

        document.getElementById("subPrice").innerText = priceInETH + " ETH";
        document.getElementById("subDuration").innerText = durationInDays + " Days";
        document.getElementById("adminAddress").innerText = currentAdminAddress;

        const planPriceInput = document.getElementById("planPriceInput");
        const planDurationInput = document.getElementById("planDurationInput");
        const planActiveInput = document.getElementById("planActiveInput");

        if (planPriceInput) planPriceInput.value = priceInETH;
        if (planDurationInput) planDurationInput.value = durationInDays;
        if (planActiveInput) planActiveInput.value = plan.isActive ? "true" : "false";

        addLogEntry(`Dashboard refreshed for ${formatPlanName(planId)}`, "success");
    } catch (error) {
        console.error("Error loading dashboard data:", error);
        addLogEntry("Failed to load dashboard data", "error");
    }
}

async function refreshData() {
    const refreshBtn = document.querySelector(".refresh-btn");
    refreshBtn.disabled = true;

    try {
        await loadDashboardData();
        addLogEntry("Manual refresh completed", "success");
    } catch (error) {
        console.error("Refresh error:", error);
        addLogEntry("Refresh failed", "error");
    } finally {
        refreshBtn.disabled = false;
    }
}

async function savePlan() {
    if (!isAdmin) {
        alert("Access denied!");
        return;
    }

    const savePlanBtn = document.getElementById("savePlanBtn");

    try {
        const planId = selectedAdminPlanId();
        const planKey = planIdToBytes(planId);
        const priceEth = document.getElementById("planPriceInput").value.trim();
        const durationDays = document.getElementById("planDurationInput").value.trim();
        const isActive = document.getElementById("planActiveInput").value === "true";

        if (!priceEth || Number(priceEth) <= 0) {
            throw new Error("Price must be greater than 0 ETH");
        }

        if (!durationDays || Number(durationDays) <= 0) {
            throw new Error("Duration must be greater than 0 days");
        }

        savePlanBtn.disabled = true;
        savePlanBtn.innerText = "Saving plan...";

        addLogEntry(`Updating ${formatPlanName(planId)} plan`, "warning");

        const tx = await adminContract.setPlan(
            planKey,
            ethers.utils.parseEther(priceEth),
            Number(durationDays) * 24 * 60 * 60,
            isActive
        );

        addLogEntry("Transaction submitted for plan update", "warning");
        await tx.wait();

        addLogEntry(`Plan updated for ${formatPlanName(planId)}`, "success");
        await loadDashboardData();
    } catch (error) {
        console.error("Save plan error:", error);
        addLogEntry(error.message || "Failed to save plan", "error");
    } finally {
        savePlanBtn.disabled = false;
        savePlanBtn.innerText = "Save Plan On-Chain";
    }
}

async function withdrawFunds() {
    if (!isAdmin) {
        alert("Access denied!");
        return;
    }

    const withdrawBtn = document.getElementById("withdrawBtn");
    const statusDiv = document.getElementById("withdrawStatus");
    const txContainer = document.getElementById("txHashContainer");

    try {
        const balance = await adminProvider.getBalance(contractAddress);
        if (balance.isZero()) {
            statusDiv.className = "status-message error";
            statusDiv.innerText = "No funds to withdraw";
            statusDiv.style.display = "block";
            addLogEntry("Withdrawal attempt: No funds available", "error");
            return;
        }

        withdrawBtn.disabled = true;
        withdrawBtn.innerText = "Processing...";
        statusDiv.className = "status-message loading";
        statusDiv.innerText = "Confirm withdrawal in MetaMask...";
        statusDiv.style.display = "block";
        txContainer.style.display = "none";

        addLogEntry("Withdraw initiated", "warning");

        const tx = await adminContract.withdrawFunds();
        statusDiv.className = "status-message loading";
        statusDiv.innerText = "Mining transaction...";

        const receipt = await tx.wait();

        statusDiv.className = "status-message success";
        statusDiv.innerText = "Withdrawal successful.";
        withdrawBtn.innerText = "Withdraw All Funds";
        withdrawBtn.disabled = false;

        const txHash = receipt.transactionHash;
        document.getElementById("txHashText").innerText = txHash;
        document.getElementById("txHashLink").href = `https://sepolia.etherscan.io/tx/${txHash}`;
        txContainer.style.display = "block";

        addLogEntry(`Withdrawal successful: ${txHash.substring(0, 10)}...`, "success");
        setTimeout(loadDashboardData, 1500);
    } catch (error) {
        console.error("Withdraw error:", error);

        withdrawBtn.disabled = false;
        withdrawBtn.innerText = "Withdraw All Funds";

        let errorMessage = "Transaction failed";
        if (error.reason) errorMessage = error.reason;
        if ((error.message || "").includes("user rejected")) errorMessage = "Transaction rejected by user";

        statusDiv.className = "status-message error";
        statusDiv.innerText = errorMessage;
        statusDiv.style.display = "block";

        addLogEntry(errorMessage, "error");
    }
}

async function checkUserSubscription() {
    const userAddress = document.getElementById("userAddressInput").value.trim();
    const planId = selectedUserPlanId();
    const planKey = planIdToBytes(planId);
    const resultContainer = document.getElementById("userResultContainer");
    const errorDiv = document.getElementById("userError");

    resultContainer.style.display = "none";
    errorDiv.style.display = "none";

    try {
        if (!ethers.utils.isAddress(userAddress)) {
            throw new Error("Invalid wallet address format");
        }

        const isActive = await adminContract.checkSubscription(userAddress, planKey);
        const expiryTimestamp = await adminContract.getUserExpiry(userAddress, planKey);

        const expiryValue = ethers.BigNumber.from(expiryTimestamp).toNumber();
        const currentTime = Math.floor(Date.now() / 1000);
        const secondsLeft = expiryValue - currentTime;
        const daysLeft = Math.max(0, Math.ceil(secondsLeft / (60 * 60 * 24)));

        document.getElementById("resultAddress").innerText = userAddress;
        document.getElementById("resultPlan").innerText = formatPlanName(planId);

        const statusBadge = isActive
            ? '<span class="status-badge active">Active</span>'
            : '<span class="status-badge expired">Expired</span>';
        document.getElementById("resultStatus").innerHTML = statusBadge;

        if (expiryValue > 0) {
            const formattedDate = new Date(expiryValue * 1000).toLocaleString();
            document.getElementById("resultExpiry").innerText = formattedDate;
        } else {
            document.getElementById("resultExpiry").innerText = "No previous subscription";
        }

        document.getElementById("resultDays").innerText = `${daysLeft} days`;

        resultContainer.style.display = "block";
        addLogEntry(`Checked ${formatPlanName(planId)} status for ${userAddress.substring(0, 10)}...`, "success");
        document.getElementById("userAddressInput").value = "";
    } catch (error) {
        console.error("User check error:", error);
        errorDiv.className = "error-message";
        errorDiv.innerText = error.message || "Unknown error occurred";
        errorDiv.style.display = "block";
        addLogEntry(`User check failed: ${error.message || "Unknown"}`, "error");
    }
}

function addLogEntry(message, type = "neutral") {
    const actionsLog = document.getElementById("actionsLog");

    const waitingEntry = actionsLog.querySelector(".log-neutral:first-child");
    if (waitingEntry && waitingEntry.innerText.includes("Waiting")) {
        waitingEntry.remove();
    }

    const logEntry = document.createElement("p");
    logEntry.className = `log-entry log-${type}`;

    const timestamp = new Date().toLocaleTimeString();
    logEntry.innerText = `[${timestamp}] ${message}`;

    actionsLog.insertBefore(logEntry, actionsLog.firstChild);

    while (actionsLog.children.length > 10) {
        actionsLog.removeChild(actionsLog.lastChild);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const userInput = document.getElementById("userAddressInput");
    if (userInput) {
        userInput.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                checkUserSubscription();
            }
        });
    }
});

window.ethereum?.on("chainChanged", () => {
    location.reload();
});

window.ethereum?.on("accountsChanged", (accounts) => {
    if (accounts.length === 0) {
        alert("Please connect your wallet");
        window.location.href = "index.html";
    } else {
        location.reload();
    }
});
