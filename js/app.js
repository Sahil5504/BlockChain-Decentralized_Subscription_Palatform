const contractAddress = "0x3148B0672084B7D634667386B0bE815b88C272c2";
const contractABI = [
  {"inputs": [], "stateMutability": "nonpayable", "type": "constructor"},
  {"anonymous": false, "inputs": [{"indexed": false, "internalType": "address", "name": "owner", "type": "address"}, {"indexed": false, "internalType": "uint256", "name": "amount", "type": "uint256"}], "name": "FundsWithdrawn", "type": "event"},
  {"anonymous": false, "inputs": [{"indexed": true, "internalType": "bytes32", "name": "planId", "type": "bytes32"}, {"indexed": false, "internalType": "uint256", "name": "price", "type": "uint256"}, {"indexed": false, "internalType": "uint256", "name": "duration", "type": "uint256"}, {"indexed": false, "internalType": "bool", "name": "isActive", "type": "bool"}], "name": "PlanUpdated", "type": "event"},
  {"anonymous": false, "inputs": [{"indexed": true, "internalType": "address", "name": "subscriber", "type": "address"}, {"indexed": true, "internalType": "bytes32", "name": "planId", "type": "bytes32"}, {"indexed": false, "internalType": "uint256", "name": "expiresAt", "type": "uint256"}], "name": "Renewed", "type": "event"},
  {"anonymous": false, "inputs": [{"indexed": true, "internalType": "address", "name": "subscriber", "type": "address"}, {"indexed": true, "internalType": "bytes32", "name": "planId", "type": "bytes32"}, {"indexed": false, "internalType": "uint256", "name": "expiresAt", "type": "uint256"}], "name": "Subscribed", "type": "event"},
  {"inputs": [{"internalType": "address", "name": "_user", "type": "address"}, {"internalType": "bytes32", "name": "_planId", "type": "bytes32"}], "name": "checkSubscription", "outputs": [{"internalType": "bool", "name": "", "type": "bool"}], "stateMutability": "view", "type": "function"},
  {"inputs": [{"internalType": "bytes32", "name": "_planId", "type": "bytes32"}], "name": "getPlan", "outputs": [{"internalType": "uint256", "name": "price", "type": "uint256"}, {"internalType": "uint256", "name": "duration", "type": "uint256"}, {"internalType": "bool", "name": "isActive", "type": "bool"}], "stateMutability": "view", "type": "function"},
  {"inputs": [{"internalType": "address", "name": "_user", "type": "address"}, {"internalType": "bytes32", "name": "_planId", "type": "bytes32"}], "name": "getUserExpiry", "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}], "stateMutability": "view", "type": "function"},
  {"inputs": [], "name": "owner", "outputs": [{"internalType": "address", "name": "", "type": "address"}], "stateMutability": "view", "type": "function"},
  {"inputs": [{"internalType": "bytes32", "name": "", "type": "bytes32"}], "name": "plans", "outputs": [{"internalType": "uint256", "name": "price", "type": "uint256"}, {"internalType": "uint256", "name": "duration", "type": "uint256"}, {"internalType": "bool", "name": "isActive", "type": "bool"}], "stateMutability": "view", "type": "function"},
  {"inputs": [{"internalType": "bytes32", "name": "_planId", "type": "bytes32"}], "name": "renew", "outputs": [], "stateMutability": "payable", "type": "function"},
  {"inputs": [{"internalType": "bytes32", "name": "_planId", "type": "bytes32"}, {"internalType": "uint256", "name": "_price", "type": "uint256"}, {"internalType": "uint256", "name": "_duration", "type": "uint256"}, {"internalType": "bool", "name": "_isActive", "type": "bool"}], "name": "setPlan", "outputs": [], "stateMutability": "nonpayable", "type": "function"},
  {"inputs": [{"internalType": "bytes32", "name": "_planId", "type": "bytes32"}], "name": "subscribe", "outputs": [], "stateMutability": "payable", "type": "function"},
  {"inputs": [{"internalType": "address", "name": "", "type": "address"}, {"internalType": "bytes32", "name": "", "type": "bytes32"}], "name": "userExpiries", "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}], "stateMutability": "view", "type": "function"},
  {"inputs": [], "name": "withdrawFunds", "outputs": [], "stateMutability": "nonpayable", "type": "function"}
];

const PLATFORM_CONTENT = {
  NETFLIX: {
    logo: "NETFLIX",
    heroTitle: "Unlimited Entertainment",
    heroSubtitle: "Movies, TV shows, and more. All in stunning quality.",
    dashboardTitle: "Netflix Premium Hub",
    dashboardSubtitle: "Your subscription unlocks Netflix style premium catalog streaming access.",
    rowTitle: "Trending On Netflix",
    renewColor: "#E50914",
    images: [
      "//images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=400&q=80",
      "//images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&q=80",
      "//images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=400&q=80",
      "//images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=400&q=80"
    ]
  },
  JIOHOTSTAR: {
    logo: "JioHotstar",
    heroTitle: "Cricket & Drama Live",
    heroSubtitle: "Live sports, exclusive serials, and blockbuster movies.",
    dashboardTitle: "JioHotstar Sports Arena",
    dashboardSubtitle: "Live cricket, football highlights, and premium drama channels are unlocked.",
    rowTitle: "Live & Trending On JioHotstar",
    renewColor: "#5B2C8A",
    images: [
      "//images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=400&q=80",
      "//images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=400&q=80",
      "//images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?auto=format&fit=crop&w=400&q=80",
      "//images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=400&q=80"
    ]
  },
  ZEE5: {
    logo: "Zee5",
    heroTitle: "Original Indian Content",
    heroSubtitle: "Web series, movies, and shows in your language.",
    dashboardTitle: "Zee5 Originals Lounge",
    dashboardSubtitle: "Enjoy regional originals, thriller series, and premium entertainment episodes.",
    rowTitle: "Top Picks On Zee5",
    renewColor: "#FFD700",
    images: [
      "//images.unsplash.com/photo-1603190287605-e6ade32fa852?auto=format&fit=crop&w=400&q=80",
      "//images.unsplash.com/photo-1603739903239-8b6e64c3b185?auto=format&fit=crop&w=400&q=80",
      "//images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=400&q=80",
      "//images.unsplash.com/photo-1585951237318-9ea5e175b891?auto=format&fit=crop&w=400&q=80"
    ]
  }
};

let provider, signer, contract;
let contractDeployed = false;

function selectedPlanId() {
  const platformSelect = document.getElementById("platformSelect");
  return platformSelect ? platformSelect.value : "NETFLIX";
}

function selectedPlanBytes32() {
  return ethers.utils.formatBytes32String(selectedPlanId());
}

function formatPlanLabel(planId) {
  if (planId === "JIOHOTSTAR") return "JioHotstar";
  if (planId === "ZEE5") return "Zee5";
  return "Netflix";
}

function applyDashboardLayout(planId) {
  const standardDashboard = document.getElementById("standardDashboard");
  const jioStoryDashboard = document.getElementById("jioStoryDashboard");
  const zeeDashboard = document.getElementById("zeeDashboard");

  if (!standardDashboard || !jioStoryDashboard || !zeeDashboard) return;

  if (planId === "JIOHOTSTAR") {
    standardDashboard.style.display = "none";
    jioStoryDashboard.style.display = "block";
    zeeDashboard.style.display = "none";
  } else if (planId === "ZEE5") {
    standardDashboard.style.display = "none";
    jioStoryDashboard.style.display = "none";
    zeeDashboard.style.display = "block";
  } else {
    standardDashboard.style.display = "block";
    jioStoryDashboard.style.display = "none";
    zeeDashboard.style.display = "none";
  }
}

function updatePlatformTheme() {
  const planId = selectedPlanId();
  const content = PLATFORM_CONTENT[planId] || PLATFORM_CONTENT.NETFLIX;
  const appBody = document.getElementById("appBody");

  appBody.setAttribute("data-platform", planId);
  document.getElementById("platformLogo").innerText = content.logo;
  document.getElementById("heroTitle").innerText = content.heroTitle;
  document.getElementById("heroSubtitle").innerText = content.heroSubtitle;
  document.getElementById("dashboardTitle").innerText = content.dashboardTitle;
  document.getElementById("dashboardSubtitle").innerText = content.dashboardSubtitle;
  document.getElementById("dashboardRowTitle").innerText = content.rowTitle;
  applyDashboardLayout(planId);

  const renewBtn = document.getElementById("renewBtn");
  if (renewBtn) renewBtn.style.backgroundColor = content.renewColor;

  const imageTargets = ["dashImg1", "dashImg2", "dashImg3", "dashImg4"];
  imageTargets.forEach((id, index) => {
    const img = document.getElementById(id);
    if (img && content.images[index]) {
      img.src = content.images[index];
      img.alt = `${content.logo} content ${index + 1}`;
    }
  });

  if (contractDeployed && contract) {
    loadPlanInfo();
  }
  if (signer) {
    checkAccess();
  }
}

async function validateContract() {
  try {
    const code = await provider.getCode(contractAddress);
    if (code === "0x") {
      console.warn("Contract not deployed at address:", contractAddress);
      return false;
    }

    const readOnly = new ethers.Contract(contractAddress, contractABI, provider);
    await readOnly.getPlan(ethers.utils.formatBytes32String("NETFLIX"));

    contractDeployed = true;
    return true;
  } catch (error) {
    console.error("Error validating contract:", error);
    return false;
  }
}

async function loadPlanInfo() {
  if (!contractDeployed || !contract) return;

  const planId = selectedPlanId();
  const planData = await contract.getPlan(selectedPlanBytes32());
  const priceEth = ethers.utils.formatEther(planData.price);
  const days = Math.floor(planData.duration / (24 * 60 * 60));
  const subscribeBtn = document.getElementById("subscribeBtn");
  const renewBtn = document.getElementById("renewBtn");

  subscribeBtn.innerText = `Subscribe ${formatPlanLabel(planId)} (${priceEth} ETH / ${days}d)`;
  renewBtn.innerText = `Renew ${formatPlanLabel(planId)} (${priceEth} ETH)`;

  if (!planData.isActive) {
    document.getElementById("statusMessage").innerText = `${formatPlanLabel(planId)} plan is currently inactive.`;
    subscribeBtn.style.display = "none";
    renewBtn.style.display = "none";
  } else if (signer) {
    subscribeBtn.style.display = "block";
    renewBtn.style.display = "block";
  }
}

async function connectWallet() {
  if (window.ethereum) {
    try {
      await window.ethereum.request({ method: "eth_requestAccounts" });
      provider = new ethers.providers.Web3Provider(window.ethereum);

      const network = await provider.getNetwork();
      if (network.chainId !== 11155111) {
        alert("Please switch MetaMask to the Sepolia Network!");
        return;
      }

      signer = provider.getSigner();
      const userAddress = await signer.getAddress();
      contract = new ethers.Contract(contractAddress, contractABI, signer);

      const isDeployed = await validateContract();

      if (isDeployed) {
        document.getElementById("statusMessage").innerText = "Wallet connected. Fetching decentralized plan data...";
      } else {
        document.getElementById("statusMessage").innerText = "Contract not found on Sepolia for this address.";
      }

      document.getElementById("connectBtn").style.display = "none";

      const walletDiv = document.getElementById("walletAddress");
      walletDiv.style.display = "block";
      walletDiv.innerText = userAddress.substring(0, 6) + "..." + userAddress.substring(38);

      if (isDeployed) {
        await loadPlanInfo();
        await checkAccess();
      } else {
        document.getElementById("subscribeBtn").style.display = "none";
        document.getElementById("renewBtn").style.display = "none";
      }
    } catch (error) {
      console.error(error);
      document.getElementById("statusMessage").innerText = "Connection failed.";
    }
  } else {
    alert("Please install MetaMask!");
  }
}

async function checkAccess() {
  try {
    const userAddress = await signer.getAddress();
    const planId = selectedPlanId();
    const planKey = selectedPlanBytes32();

    if (!contractDeployed) {
      document.getElementById("statusMessage").innerText = "Contract not deployed. Please deploy to Sepolia first.";
      return;
    }

    const isActive = await contract.checkSubscription(userAddress, planKey);

    try {
      const contractOwner = await contract.owner();
      if (userAddress.toLowerCase() === contractOwner.toLowerCase()) {
        const adminBtn = document.getElementById("adminBtn");
        if (adminBtn) {
          adminBtn.style.display = "block";
        }
      }
    } catch (ownerError) {
      console.warn("Could not fetch contract owner:", ownerError);
    }

    if (isActive) {
      const expiryTimestamp = await contract.getUserExpiry(userAddress, planKey);
      const currentTime = Math.floor(Date.now() / 1000);
      const secondsLeft = expiryTimestamp.toNumber() - currentTime;
      const daysLeft = Math.max(0, Math.ceil(secondsLeft / (60 * 60 * 24)));

      document.getElementById("timeLeft").innerText = `${formatPlanLabel(planId)}: ${daysLeft} Days Left`;
      document.getElementById("subDashboard").style.display = "flex";
      document.getElementById("paywallSection").style.display = "none";
      document.getElementById("mainContent").style.display = "block";
      applyDashboardLayout(planId);
    } else {
      document.getElementById("subDashboard").style.display = "none";
      document.getElementById("paywallSection").style.display = "flex";
      document.getElementById("mainContent").style.display = "none";
      applyDashboardLayout("NETFLIX");
      document.getElementById("statusMessage").innerText = `No active ${formatPlanLabel(planId)} subscription. Subscribe or renew to continue.`;
    }
  } catch (error) {
    console.error("Error checking status", error);
    document.getElementById("statusMessage").innerText = "Connection error. Please try again.";
  }
}

async function retryAccess() {
  document.getElementById("statusMessage").innerText = "Retrying verification...";
  await new Promise((r) => setTimeout(r, 1000));
  await checkAccess();
}

async function subscribe() {
  try {
    const planKey = selectedPlanBytes32();

    if (!contractDeployed) {
      document.getElementById("statusMessage").innerText = "Contract not deployed on Sepolia.";
      return;
    }

    document.getElementById("subscribeBtn").style.display = "none";
    document.getElementById("loader").style.display = "block";
    document.getElementById("statusMessage").innerText = "Confirm subscribe transaction in MetaMask...";
    document.getElementById("statusMessage").style.color = "#ffc107";

    const planData = await contract.getPlan(planKey);
    if (!planData.isActive) {
      throw new Error("Selected plan is inactive");
    }

    const tx = await contract.subscribe(planKey, { value: planData.price });
    document.getElementById("statusMessage").innerText = "Mining block. Please wait...";
    await tx.wait();

    document.getElementById("loader").style.display = "none";
    document.getElementById("subscribeBtn").style.display = "block";
    document.getElementById("statusMessage").innerText = "Subscribed successfully.";
    document.getElementById("statusMessage").style.color = "#00ff88";

    await loadPlanInfo();
    await checkAccess();
  } catch (error) {
    console.error("Subscribe error:", error);
    document.getElementById("loader").style.display = "none";
    document.getElementById("subscribeBtn").style.display = "block";

    const errorMsg = error.message || "";
    if (errorMsg.includes("user rejected transaction")) {
      document.getElementById("statusMessage").innerText = "Transaction rejected.";
    } else {
      document.getElementById("statusMessage").innerText = "Subscription failed. Please try again.";
    }
    document.getElementById("statusMessage").style.color = "#E50914";
  }
}

async function renewSubscription() {
  try {
    const planKey = selectedPlanBytes32();

    if (!contractDeployed) {
      document.getElementById("statusMessage").innerText = "Contract not deployed on Sepolia.";
      return;
    }

    document.getElementById("renewBtn").style.display = "none";
    document.getElementById("loader").style.display = "block";
    document.getElementById("statusMessage").innerText = "Confirm renewal transaction in MetaMask...";
    document.getElementById("statusMessage").style.color = "#ffc107";

    const planData = await contract.getPlan(planKey);
    if (!planData.isActive) {
      throw new Error("Selected plan is inactive");
    }

    const tx = await contract.renew(planKey, { value: planData.price });
    document.getElementById("statusMessage").innerText = "Mining renewal transaction...";
    await tx.wait();

    document.getElementById("loader").style.display = "none";
    document.getElementById("renewBtn").style.display = "block";
    document.getElementById("statusMessage").innerText = "Renewal successful.";
    document.getElementById("statusMessage").style.color = "#00ff88";

    await loadPlanInfo();
    await checkAccess();
  } catch (error) {
    console.error("Renew error:", error);
    document.getElementById("loader").style.display = "none";
    document.getElementById("renewBtn").style.display = "block";

    const errorMsg = error.message || "";
    if (errorMsg.includes("No existing subscription")) {
      document.getElementById("statusMessage").innerText = "No existing subscription for this app. Use Subscribe first.";
    } else if (errorMsg.includes("user rejected transaction")) {
      document.getElementById("statusMessage").innerText = "Renewal rejected.";
    } else {
      document.getElementById("statusMessage").innerText = "Renewal failed. Please try again.";
    }
    document.getElementById("statusMessage").style.color = "#E50914";
  }
}

function openModal() {
  document.getElementById("movieModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("movieModal").style.display = "none";
}

document.addEventListener("DOMContentLoaded", () => {
  updatePlatformTheme();

  const platformSelect = document.getElementById("platformSelect");
  if (!platformSelect) return;

  platformSelect.addEventListener("change", () => {
    updatePlatformTheme();
  });
});
