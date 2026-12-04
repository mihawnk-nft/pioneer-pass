// Pioneer Pass (PPASS) frontend — no build step, no backend.
// Reads come from a public BSC RPC. Writes only happen when the user clicks
// a button and confirms the transaction in their own wallet. This page never
// asks for a seed phrase or private key, and never sends anything by itself.

'use strict';

var CONTRACT_ADDRESS = '0x17bC591eEd683c58b91a573363e98B045FC48712';
var AGENT_ID_ADDRESS = '0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F';
var RPC_URLS = [
  'https://bsc-dataseed.binance.org',
  'https://bsc-dataseed1.defibit.io',
  'https://bsc-dataseed1.ninicoin.io',
  'https://bsc.publicnode.com',
  'https://bnb.api.onfinality.io/public'
];
var RPC_URL = RPC_URLS[0]; // first choice; also used for wallet_addEthereumChain
var rpcIndex = 0;
var CHAIN_ID = 56; // BSC Mainnet
var BSCSCAN_TX = 'https://bscscan.com/tx/';

var ABI = [{"type": "constructor", "inputs": [{"name": "_agentId", "type": "address", "internalType": "address"}, {"name": "baseURI", "type": "string", "internalType": "string"}], "stateMutability": "nonpayable"}, {"type": "function", "name": "agentId", "inputs": [], "outputs": [{"name": "", "type": "address", "internalType": "contract IAgentId"}], "stateMutability": "view"}, {"type": "function", "name": "approve", "inputs": [{"name": "to", "type": "address", "internalType": "address"}, {"name": "tokenId", "type": "uint256", "internalType": "uint256"}], "outputs": [], "stateMutability": "nonpayable"}, {"type": "function", "name": "balanceOf", "inputs": [{"name": "account", "type": "address", "internalType": "address"}], "outputs": [{"name": "", "type": "uint256", "internalType": "uint256"}], "stateMutability": "view"}, {"type": "function", "name": "checkIn", "inputs": [], "outputs": [], "stateMutability": "nonpayable"}, {"type": "function", "name": "getApproved", "inputs": [{"name": "tokenId", "type": "uint256", "internalType": "uint256"}], "outputs": [{"name": "", "type": "address", "internalType": "address"}], "stateMutability": "view"}, {"type": "function", "name": "hasMinted", "inputs": [{"name": "", "type": "address", "internalType": "address"}], "outputs": [{"name": "", "type": "bool", "internalType": "bool"}], "stateMutability": "view"}, {"type": "function", "name": "isApprovedForAll", "inputs": [{"name": "account", "type": "address", "internalType": "address"}, {"name": "operator", "type": "address", "internalType": "address"}], "outputs": [{"name": "", "type": "bool", "internalType": "bool"}], "stateMutability": "view"}, {"type": "function", "name": "lastCheckInDay", "inputs": [{"name": "", "type": "address", "internalType": "address"}], "outputs": [{"name": "", "type": "uint256", "internalType": "uint256"}], "stateMutability": "view"}, {"type": "function", "name": "levelOf", "inputs": [{"name": "holder", "type": "address", "internalType": "address"}], "outputs": [{"name": "", "type": "uint256", "internalType": "uint256"}], "stateMutability": "view"}, {"type": "function", "name": "mint", "inputs": [], "outputs": [], "stateMutability": "nonpayable"}, {"type": "function", "name": "name", "inputs": [], "outputs": [{"name": "", "type": "string", "internalType": "string"}], "stateMutability": "view"}, {"type": "function", "name": "nextTokenId", "inputs": [], "outputs": [{"name": "", "type": "uint256", "internalType": "uint256"}], "stateMutability": "view"}, {"type": "function", "name": "owner", "inputs": [], "outputs": [{"name": "", "type": "address", "internalType": "address"}], "stateMutability": "view"}, {"type": "function", "name": "ownerOf", "inputs": [{"name": "tokenId", "type": "uint256", "internalType": "uint256"}], "outputs": [{"name": "", "type": "address", "internalType": "address"}], "stateMutability": "view"}, {"type": "function", "name": "safeTransferFrom", "inputs": [{"name": "from", "type": "address", "internalType": "address"}, {"name": "to", "type": "address", "internalType": "address"}, {"name": "tokenId", "type": "uint256", "internalType": "uint256"}], "outputs": [], "stateMutability": "nonpayable"}, {"type": "function", "name": "safeTransferFrom", "inputs": [{"name": "from", "type": "address", "internalType": "address"}, {"name": "to", "type": "address", "internalType": "address"}, {"name": "tokenId", "type": "uint256", "internalType": "uint256"}, {"name": "data", "type": "bytes", "internalType": "bytes"}], "outputs": [], "stateMutability": "nonpayable"}, {"type": "function", "name": "setApprovalForAll", "inputs": [{"name": "operator", "type": "address", "internalType": "address"}, {"name": "approved", "type": "bool", "internalType": "bool"}], "outputs": [], "stateMutability": "nonpayable"}, {"type": "function", "name": "setBaseURI", "inputs": [{"name": "uri", "type": "string", "internalType": "string"}], "outputs": [], "stateMutability": "nonpayable"}, {"type": "function", "name": "streak", "inputs": [{"name": "", "type": "address", "internalType": "address"}], "outputs": [{"name": "", "type": "uint256", "internalType": "uint256"}], "stateMutability": "view"}, {"type": "function", "name": "supportsInterface", "inputs": [{"name": "interfaceId", "type": "bytes4", "internalType": "bytes4"}], "outputs": [{"name": "", "type": "bool", "internalType": "bool"}], "stateMutability": "pure"}, {"type": "function", "name": "symbol", "inputs": [], "outputs": [{"name": "", "type": "string", "internalType": "string"}], "stateMutability": "view"}, {"type": "function", "name": "tokenOf", "inputs": [{"name": "", "type": "address", "internalType": "address"}], "outputs": [{"name": "", "type": "uint256", "internalType": "uint256"}], "stateMutability": "view"}, {"type": "function", "name": "tokenURI", "inputs": [{"name": "tokenId", "type": "uint256", "internalType": "uint256"}], "outputs": [{"name": "", "type": "string", "internalType": "string"}], "stateMutability": "view"}, {"type": "function", "name": "totalCheckIns", "inputs": [{"name": "", "type": "address", "internalType": "address"}], "outputs": [{"name": "", "type": "uint256", "internalType": "uint256"}], "stateMutability": "view"}, {"type": "function", "name": "transferFrom", "inputs": [{"name": "from", "type": "address", "internalType": "address"}, {"name": "to", "type": "address", "internalType": "address"}, {"name": "tokenId", "type": "uint256", "internalType": "uint256"}], "outputs": [], "stateMutability": "nonpayable"}, {"type": "event", "name": "Approval", "inputs": [{"name": "owner", "type": "address", "indexed": true, "internalType": "address"}, {"name": "approved", "type": "address", "indexed": true, "internalType": "address"}, {"name": "tokenId", "type": "uint256", "indexed": true, "internalType": "uint256"}], "anonymous": false}, {"type": "event", "name": "ApprovalForAll", "inputs": [{"name": "owner", "type": "address", "indexed": true, "internalType": "address"}, {"name": "operator", "type": "address", "indexed": true, "internalType": "address"}, {"name": "approved", "type": "bool", "indexed": false, "internalType": "bool"}], "anonymous": false}, {"type": "event", "name": "BadgeMinted", "inputs": [{"name": "holder", "type": "address", "indexed": true, "internalType": "address"}, {"name": "tokenId", "type": "uint256", "indexed": true, "internalType": "uint256"}], "anonymous": false}, {"type": "event", "name": "CheckedIn", "inputs": [{"name": "holder", "type": "address", "indexed": true, "internalType": "address"}, {"name": "streak", "type": "uint256", "indexed": false, "internalType": "uint256"}, {"name": "day", "type": "uint256", "indexed": false, "internalType": "uint256"}], "anonymous": false}, {"type": "event", "name": "Transfer", "inputs": [{"name": "from", "type": "address", "indexed": true, "internalType": "address"}, {"name": "to", "type": "address", "indexed": true, "internalType": "address"}, {"name": "tokenId", "type": "uint256", "indexed": true, "internalType": "uint256"}], "anonymous": false}, {"type": "error", "name": "AlreadyCheckedInToday", "inputs": []}, {"type": "error", "name": "AlreadyMinted", "inputs": []}, {"type": "error", "name": "ApprovalToCurrentOwner", "inputs": []}, {"type": "error", "name": "MintToZeroAddress", "inputs": []}, {"type": "error", "name": "NoBadge", "inputs": []}, {"type": "error", "name": "NonexistentToken", "inputs": [{"name": "tokenId", "type": "uint256", "internalType": "uint256"}]}, {"type": "error", "name": "NotAgentIdHolder", "inputs": []}, {"type": "error", "name": "NotOwnerNorApproved", "inputs": []}, {"type": "error", "name": "TransferFromIncorrectOwner", "inputs": []}, {"type": "error", "name": "TransferToZeroAddress", "inputs": []}];

var AGENT_ID_ABI = ['function balanceOf(address owner) view returns (uint256)'];

var LEVEL_NAMES = ['No badge', 'Bronze', 'Silver', 'Gold'];
var LEVEL_ICONS = ['', '🥉', '🥈', '🥇'];

var readProvider = null;
var readContract = null;
var agentIdContract = null;
var walletProvider = null; // ethers.BrowserProvider, created on connect
var account = null;
var busy = false;

function $(id) { return document.getElementById(id); }

function showStatus(el, msg, kind) {
  el.className = 'status show ' + (kind || 'info');
  el.innerHTML = msg;
}
function hideStatus(el) { el.className = 'status'; el.innerHTML = ''; }

function shortAddr(a) { return a ? a.slice(0, 6) + '…' + a.slice(-4) : ''; }

function todayDayNumber() {
  // Matches the contract: block.timestamp / 1 days (UTC days).
  return Math.floor(Date.now() / 1000 / 86400);
}

// Try each public BSC RPC in order until one answers; the single-RPC version
// failed with "Failed to fetch" on a slow mobile connection (5 Dec 2026).
function providerWithTimeout(url, ms) {
  var provider = new window.ethers.JsonRpcProvider(url);
  var timeout = new Promise(function (_, reject) {
    setTimeout(function () { reject(new Error('RPC timeout')); }, ms);
  });
  return Promise.race([provider.getBlockNumber().then(function () { return provider; }), timeout]);
}

async function pickWorkingProvider() {
  var lastErr = null;
  for (var i = 0; i < RPC_URLS.length; i++) {
    try {
      var p = await providerWithTimeout(RPC_URLS[i], 10000);
      rpcIndex = i;
      return p;
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('No BSC RPC reachable');
}

function buildReadContracts(provider) {
  readProvider = provider;
  readContract = new window.ethers.Contract(CONTRACT_ADDRESS, ABI, readProvider);
  agentIdContract = new window.ethers.Contract(AGENT_ID_ADDRESS, AGENT_ID_ABI, readProvider);
}

function friendlyError(err) {
  if (!err) return 'Unknown error.';
  if (err.code === 'ACTION_REJECTED' || err.code === 4001) {
    return 'You rejected the transaction in your wallet — nothing was sent.';
  }
  // Ethers v6 decodes custom errors from the ABI when it has revert data.
  var name = (err.info && err.info.errorName) || err.errorName || null;
  if (!name && err.data && readContract) {
    try { var parsed = readContract.interface.parseError(err.data); if (parsed) name = parsed.name; } catch (e) { /* ignore */ }
  }
  if (!name && err.revert && err.revert.name) name = err.revert.name;
  var map = {
    NotAgentIdHolder: 'This wallet does not hold an Agent ID, so the contract will not let it mint or check in.',
    AlreadyMinted: 'This wallet already minted a badge — one badge per wallet.',
    AlreadyCheckedInToday: 'You already checked in today. Come back tomorrow to keep the streak going.',
    NoBadge: 'Mint your badge first — check-in needs a badge.',
    NonexistentToken: 'That token does not exist.'
  };
  if (name && map[name]) return map[name] + ' (' + name + ')';
  var msg = err.shortMessage || err.message || String(err);
  if (msg.length > 300) msg = msg.slice(0, 300) + '…';
  return 'Transaction failed: ' + msg;
}

function setButtons(mintEnabled, checkinEnabled) {
  $('btn-mint').disabled = !mintEnabled || busy;
  $('btn-checkin').disabled = !checkinEnabled || busy;
}

async function loadPublicStats() {
  try {
    var next = await readContract.nextTokenId();
    $('stat-total').textContent = (BigInt(next) - 1n).toString();
  } catch (e) {
    $('stat-total').textContent = 'unavailable';
  }
}

async function refreshState() {
  if (!account) return;
  setButtons(false, false);
  $('st-hint').textContent = 'Reading your badge from the contract…';
  try {
    var results = await Promise.all([
      agentIdContract.balanceOf(account),
      readContract.hasMinted(account),
      readContract.streak(account),
      readContract.totalCheckIns(account),
      readContract.lastCheckInDay(account),
      readContract.levelOf(account)
    ]);
    var agentBal = results[0], minted = results[1], streak = results[2];
    var total = results[3], lastDay = results[4], level = results[5];
    var tokenId = null;
    if (minted) tokenId = await readContract.tokenOf(account);

    var hasAgent = BigInt(agentBal) > 0n;
    var today = todayDayNumber();
    var lastDayNum = Number(lastDay);
    var checkedInToday = minted && lastDayNum === today;
    var canMint = hasAgent && !minted;
    var canCheckIn = minted && hasAgent && !checkedInToday;

    $('st-agent').innerHTML = hasAgent
      ? '<span class="pill ok">Held ✓</span>'
      : '<span class="pill bad">Not held</span>';
    $('st-badge').innerHTML = minted
      ? '<span class="pill ok">Minted ✓</span>'
      : '<span class="pill muted">Not minted</span>';
    $('st-token').textContent = minted ? ('#' + tokenId.toString()) : '—';
    $('st-streak').textContent = streak.toString() + (streak > 0n ? ' day' + (streak === 1n ? '' : 's') : '');
    $('st-total').textContent = total.toString();
    var lvl = Number(level);
    $('st-level').textContent = (LEVEL_ICONS[lvl] ? LEVEL_ICONS[lvl] + ' ' : '') + LEVEL_NAMES[lvl];
    $('st-today').innerHTML = !minted
      ? '<span class="pill muted">Mint first</span>'
      : checkedInToday
        ? '<span class="pill ok">Done ✓</span>'
        : '<span class="pill warn">Not yet</span>';

    var hint = '';
    if (!hasAgent) {
      hint = 'You need to hold an Agent ID to mint or check in. The contract checks this on-chain.';
    } else if (!minted) {
      hint = 'You hold an Agent ID — you can mint your free badge now (gas only).';
    } else if (checkedInToday) {
      hint = 'Checked in for today. Come back tomorrow to grow your streak.';
    } else if (lastDayNum > 0 && lastDayNum < today - 1) {
      hint = 'You missed at least one day — your next check-in restarts the streak at 1.';
    } else if (lastDayNum === today - 1) {
      hint = 'You checked in yesterday — check in today to keep the streak alive.';
    } else {
      hint = 'Ready to check in.';
    }
    $('st-hint').textContent = hint;
    setButtons(canMint, canCheckIn);
  } catch (e) {
    // Read failed (often a dead/slow RPC on mobile) — try the next RPC once
    // per remaining entry, then give up with the original error.
    if (rpcIndex + 1 < RPC_URLS.length) {
      try {
        rpcIndex++;
        buildReadContracts(new window.ethers.JsonRpcProvider(RPC_URLS[rpcIndex]));
        return refreshState();
      } catch (e2) { /* fall through to the error below */ }
    }
    $('st-hint').textContent = 'Could not read badge state: ' + (e.shortMessage || e.message || e);
    setButtons(false, false);
  }
}

async function ensureBsc() {
  var chainHex = await window.ethereum.request({ method: 'eth_chainId' });
  if (parseInt(chainHex, 16) === CHAIN_ID) return true;
  $('btn-switch').style.display = '';
  showStatus($('wallet-status'), 'Your wallet is on the wrong network. Switch to BSC Mainnet (chain 56) to continue.', 'warn');
  return false;
}

async function switchToBsc() {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: '0x38' }]
    });
    return true;
  } catch (err) {
    if (err && err.code === 4902) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: '0x38',
            chainName: 'BSC Mainnet',
            nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
            rpcUrls: [RPC_URL],
            blockExplorerUrls: ['https://bscscan.com']
          }]
        });
        return true;
      } catch (e2) {
        showStatus($('wallet-status'), 'Could not add BSC Mainnet to your wallet: ' + friendlyError(e2), 'err');
        return false;
      }
    }
    showStatus($('wallet-status'), 'Network switch failed: ' + friendlyError(err), 'err');
    return false;
  }
}

async function switchWallet() {
  if (!window.ethereum) {
    showStatus($('wallet-status'), 'No wallet found in this browser. On a phone, open this page inside your wallet app\u2019s browser (e.g. MetaMask app or the Binance app dApp browser).', 'err');
    return;
  }
  try {
    await window.ethereum.request({
      method: 'wallet_requestPermissions',
      params: [{ eth_accounts: {} }]
    });
    var accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    if (!accounts || !accounts.length) {
      showStatus($('wallet-status'), 'No account selected.', 'warn');
      return;
    }
    account = accounts[0];
    walletProvider = new window.ethers.BrowserProvider(window.ethereum);
    $('wallet-state').innerHTML = 'Connected: <span class="mono">' + account + '</span>';
    $('badge-card').style.display = '';
    hideStatus($('wallet-status'));
    if (await ensureBsc()) { $('btn-switch').style.display = 'none'; }
    await refreshState();
  } catch (e) {
    if (e && (e.code === 4001 || e.code === 'ACTION_REJECTED')) {
      showStatus($('wallet-status'), 'Wallet switch cancelled \u2014 still connected to the previous wallet.', 'warn');
      return;
    }
    // Some wallets (notably in-app browsers) do not support the permissions
    // prompt. Fall back to switching inside the wallet app itself.
    showStatus($('wallet-status'), 'This wallet did not show an account picker. Switch to the wallet that holds your Agent ID inside your wallet app first, then reload this page.', 'warn');
  }
}

async function connect() {
  hideStatus($('wallet-status'));
  if (typeof window.ethers === 'undefined') {
    showStatus($('wallet-status'), 'The page library failed to load (ethers from the CDN). Check your connection and reload.', 'err');
    return;
  }
  if (!window.ethereum) {
    showStatus($('wallet-status'), 'No wallet found in this browser. On a phone, open this page inside your wallet app\u2019s browser (e.g. MetaMask app or the Binance app dApp browser). On a computer, install the MetaMask extension and reload this page.', 'err');
    return;
  }
  try {
    var accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    if (!accounts || !accounts.length) {
      showStatus($('wallet-status'), 'No account selected.', 'warn');
      return;
    }
    account = accounts[0];
    walletProvider = new window.ethers.BrowserProvider(window.ethereum);
    $('wallet-state').innerHTML = 'Connected: <span class="mono">' + account + '</span>';
    $('badge-card').style.display = '';
    var ok = await ensureBsc();
    if (ok) {
      $('btn-switch').style.display = 'none';
      hideStatus($('wallet-status'));
    }
    await refreshState();
  } catch (e) {
    showStatus($('wallet-status'), 'Could not connect wallet: ' + friendlyError(e), 'err');
  }
}

async function sendTx(kind) {
  if (!account || busy) return;
  if (!window.ethereum) return;
  busy = true;
  setButtons(false, false);
  var txEl = $('tx-status');
  var label = kind === 'mint' ? 'Minting your badge' : 'Checking in';
  showStatus(txEl, label + '… confirm the transaction in your wallet.', 'info');
  try {
    var onBsc = await ensureBsc();
    if (!onBsc) { busy = false; await refreshState(); return; }
    var signer = await walletProvider.getSigner();
    var contract = new window.ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
    var tx = kind === 'mint' ? await contract.mint() : await contract.checkIn();
    showStatus(txEl, 'Transaction sent — waiting for confirmation…<br><a href="' + BSCSCAN_TX + tx.hash + '" target="_blank" rel="noopener">View on BscScan</a><br><span class="mono small">' + tx.hash + '</span>', 'info');
    var receipt = await tx.wait();
    if (receipt && receipt.status === 1) {
      showStatus(txEl, (kind === 'mint' ? 'Badge minted! 🎉' : 'Checked in! ✅') + '<br><a href="' + BSCSCAN_TX + tx.hash + '" target="_blank" rel="noopener">View on BscScan</a>', 'ok');
    } else {
      showStatus(txEl, 'Transaction was mined but did not succeed.<br><a href="' + BSCSCAN_TX + tx.hash + '" target="_blank" rel="noopener">View on BscScan</a>', 'err');
    }
    await loadPublicStats();
    await refreshState();
  } catch (e) {
    showStatus(txEl, friendlyError(e), 'err');
    await refreshState();
  }
  busy = false;
}

async function init() {
  if (typeof window.ethers === 'undefined') {
    $('stat-total').textContent = 'unavailable';
    showStatus($('wallet-status'), 'The page library failed to load (ethers from the CDN). Check your connection and reload.', 'err');
    return;
  }
  try {
    buildReadContracts(await pickWorkingProvider());
  } catch (e) {
    $('stat-total').textContent = 'unavailable';
    showStatus($('wallet-status'), 'Could not reach the BSC network from this connection. Check your connection and reload the page.', 'err');
    return;
  }
  loadPublicStats();
  $('btn-connect').addEventListener('click', connect);
  $('btn-switch-wallet').addEventListener('click', switchWallet);
  $('btn-switch').addEventListener('click', async function () {
    if (await switchToBsc()) { $('btn-switch').style.display = 'none'; hideStatus($('wallet-status')); await refreshState(); }
  });
  $('btn-mint').addEventListener('click', function () { sendTx('mint'); });
  $('btn-checkin').addEventListener('click', function () { sendTx('checkin'); });
  if (window.ethereum) {
    window.ethereum.on('accountsChanged', function (accs) {
      account = (accs && accs.length) ? accs[0] : null;
      if (!account) {
        $('wallet-state').textContent = 'Not connected yet.';
        $('badge-card').style.display = 'none';
        return;
      }
      $('wallet-state').innerHTML = 'Connected: <span class="mono">' + account + '</span>';
      $('badge-card').style.display = '';
      refreshState();
    });
    window.ethereum.on('chainChanged', function () { if (account) refreshState(); });
  }
}

document.addEventListener('DOMContentLoaded', init);
