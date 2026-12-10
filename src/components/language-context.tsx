'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'zh';

interface LanguageContextType {
  language: Language;
  lang: Language;
  setLanguage: (lang: Language) => void;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    nav_home: 'Home',
    nav_mint: 'Mint',
    nav_deploy: 'Deploy',
    nav_market: 'Market',
    nav_transfer: 'Transfer',
    nav_docs: 'Docs',
    nav_airdrop: 'Airdrop',
    nav_wallet: 'Wallet',
    nav_faq: 'FAQ',
    nav_connect_wallet: 'Connect Wallet',
    nav_connecting: 'Connecting...',
    nav_powered_by_rh: 'BUILT ON ROBINHOOD CHAIN',
    nav_wallet_address: 'Robinhood Chain EVM Address',
    nav_portfolio_link: 'My Inscriptions Portfolio',
    nav_disconnect: 'Disconnect Wallet',

    // Deploy Page
    deploy_badge: 'QUANTUM HOOD DEPLOY ENGINE // 2026',
    deploy_exclusive: 'QRC-20 PROTOCOL',
    deploy_title_1: 'DEPLOY',
    deploy_title_2: 'QRC-20 TOKEN',
    deploy_subtitle:
      'Initialize a brand new immutable QRC-20 Quantum Protocol inscription directly into Robinhood Chain EVM calldata.',
    deploy_label_ticker: '1. Token Ticker Symbol',
    deploy_ticker_hint: 'Maximum 8 alphanumeric characters (e.g. QHOOD, HOODI)',
    deploy_label_max: '2. Max Total Supply',
    deploy_label_limit: '3. Mint Limit Per Op',
    deploy_btn_connect: 'CONNECT ROBINHOOD WALLET TO DEPLOY',
    deploy_broadcasting: 'BROADCASTING ON ROBINHOOD CHAIN...',
    deploy_btn_submit: 'INITIALIZE QRC-20 PROTOCOL',
    deploy_success: 'QRC-20 PROTOCOL DEPLOYED ON ROBINHOOD CHAIN!',
    deploy_view_explorer: 'View on Robinhood Blockscout Explorer',
    deploy_preview_title: 'DEPLOY CALLDATA',
    deploy_preview_spec: 'QRC-20 UTF-8',
    deploy_meta_protocol: 'Protocol Standard:',
    deploy_meta_network: 'Network:',
    deploy_meta_gateway: 'Execution Layer:',

    // Mint Page
    mint_badge: 'QUANTUM HOOD LAUNCHPAD // 2026',
    mint_exclusive: '1ST QUANTUM PROTOCOL ON ROBINHOOD',
    mint_title_1: 'MINT',
    mint_title_2: 'INSCRIPTIONS',
    mint_subtitle:
      'Inscribe native QRC-20 Quantum Protocol tokens directly into Robinhood Chain EVM calldata with 100ms FCFS finality and sub-cent ETH gas.',
    mint_progress_title: 'TOTAL CIRCULATING MINT PROGRESS',
    mint_batch_title: 'SELECT TURBO BATCH MULTIPLIER',
    mint_batch_desc:
      'Encode up to 1,000 QRC-20 inscriptions inside 1 atomic Robinhood Chain tx',
    mint_price_label: 'TOTAL MINT SETTLEMENT',
    mint_unit_price: 'UNIT MINT FEE',
    mint_treasury_dest: 'PROTOCOL TREASURY (EVM):',
    mint_btn_connect: 'CONNECT WALLET TO INSCRIBE',
    mint_btn_broadcasting: 'SIGNING ON ROBINHOOD CHAIN...',
    mint_btn_finished: 'MINTING COMPLETE (100%)',
    mint_btn_inscribe: 'INSCRIBE',
    mint_calldata_title: 'QRC-20 CALLDATA PAYLOAD',
    mint_recent_title: 'RECENT ROBINHOOD CHAIN MINTS',
    mint_live_stream: 'LIVE FCFS STREAM',
    mint_success_title: 'INSCRIBED ON ROBINHOOD CHAIN!',
    mint_view_explorer: 'VIEW ON ROBINHOOD EXPLORER',

    // Transfer Page
    transfer_badge: 'QUANTUM HOOD TRANSFER TERMINAL // QRC-20',
    transfer_title_1: 'TRANSFER',
    transfer_title_2: 'INSCRIPTIONS',
    transfer_subtitle:
      'SEND ON-CHAIN QRC-20 BALANCES DIRECTLY TO ANY 0x WALLET ON ROBINHOOD CHAIN',
    transfer_select_asset: 'SELECT INSCRIBED ASSET',
    transfer_no_tokens:
      'No confirmed QRC-20 balances detected in this wallet yet. You can type a ticker manually below.',
    transfer_custom_ticker: 'Or type custom ticker (e.g. QHOOD, HOODI)',
    transfer_recipient_label: 'RECIPIENT ROBINHOOD CHAIN ADDRESS (0x)',
    transfer_recipient_placeholder: '0x1d817f91881979375f206bcbf8e739c35a40abed',
    transfer_amount_label: 'TRANSFER AMOUNT',
    transfer_available: 'Available:',
    transfer_value_transferred: 'Value Transferred (0 ETH Calldata Send)',
    transfer_estimated_gas: 'Estimated Robinhood L2 Gas',
    transfer_btn_connect: 'CONNECT WALLET TO TRANSFER',
    transfer_broadcasting: 'BROADCASTING ON ROBINHOOD CHAIN...',
    transfer_btn_submit: 'EXECUTE QRC-20 TRANSFER',
    transfer_success: 'TRANSFER CALLDATA CONFIRMED!',
    transfer_success_desc:
      'Your Quantum Hood inscription balance has been transferred on Robinhood Chain.',
    transfer_view_explorer: 'View Tx on Robinhood Explorer',

    // Portfolio Page
    portfolio_badge: 'ROBINHOOD CHAIN // CHAIN ID 4663',
    portfolio_shielded: 'CONNECTED EVM WALLET',
    portfolio_title_1: 'MY QUANTUM',
    portfolio_title_2: 'PORTFOLIO',
    portfolio_subtitle:
      'DECENTRALIZED QRC-20 INSCRIBED ASSETS & LIVE ROBINHOOD CHAIN LEDGER',
    portfolio_btn_mint: 'MINT MORE',
    portfolio_btn_transfer: 'TRANSFER',
    portfolio_not_connected_title: 'ROBINHOOD CHAIN WALLET NOT CONNECTED',
    portfolio_not_connected_desc:
      'Connect Robinhood Wallet, MetaMask, OKX Web3, or Rabby to inspect your QRC-20 inscribed holdings and verified transaction ledger on Chain ID 4663.',
    portfolio_btn_connect: 'CONNECT ROBINHOOD WALLET',
    portfolio_btn_install: 'WALLET SELECTOR',
    portfolio_tile_balance: 'ROBINHOOD ETH BALANCE',
    portfolio_tile_inscribed: 'QRC-20 TICKERS HELD',
    portfolio_tile_txs: 'ON-CHAIN BROADCASTS',
    portfolio_tile_address: 'CONNECTED 0x ADDRESS',
    portfolio_assets_title: 'INSCRIBED ASSET HOLDINGS',
    portfolio_no_assets:
      'No confirmed QRC-20 inscribed tokens found for this wallet address yet.',
    portfolio_activity_title: 'ON-CHAIN CALLDATA LEDGER LOGS',
    portfolio_tab_all: 'All Activities',
    portfolio_tab_mint: 'Mint Inscriptions',
    portfolio_tab_transfer: 'Transfers',
    portfolio_no_txs: 'No matching logged transactions found for this wallet.',
    portfolio_no_txs_sub:
      'Your QRC-20 deploys, mints, and transfers on Robinhood Chain will be indexed here automatically.',
    portfolio_view_calldata: 'View Payload',
    portfolio_hide_calldata: 'Hide Payload',

    // Docs Page
    docs_badge: 'QUANTUM HOOD // QRC-20 ARCHITECTURE & SPEC',
    docs_title_1: 'QUANTUM HOOD',
    docs_title_2: 'DOCUMENTATION',
    docs_subtitle:
      'Complete architectural blueprint of the First Quantum Protocol Inscription (QRC-20) on Robinhood Chain (Arbitrum Orbit Nitro L2, Chain ID 4663).',
    docs_tab_overview: 'Overview & QRC-20',
    docs_tab_overview_desc: 'First Quantum Protocol on Robinhood',
    docs_tab_deploy: 'Deploy Standard',
    docs_tab_deploy_desc: 'Initializing immutable JSON tickers',
    docs_tab_mint: 'Turbo Mint Engine',
    docs_tab_mint_desc: '1000x batching & FCFS sequencing',
    docs_tab_transfer: 'P2P Transfer',
    docs_tab_transfer_desc: 'Zero-contract 0x calldata transfer',
    docs_tab_indexing: 'Quantum Indexer',
    docs_tab_indexing_desc: 'Deterministic state & blob DA proofs',
    docs_sec_01_num: 'SECTION 01 // OVERVIEW',
    docs_sec_01_title: 'What is Quantum Hood & QRC-20 on Robinhood Chain?',
    docs_sec_01_p1:
      'Quantum Hood is the first Quantum Protocol Inscription standard built natively for Robinhood Chain (Chain ID 4663) — Robinhood’s high-speed Arbitrum Orbit L2 powered by Nitro and Ethereum Blobs DA.',
    docs_sec_01_p2:
      'Instead of deploying mutable smart contracts with admin keys or exploit surfaces, QRC-20 commits deterministic UTF-8 JSON payloads straight into EVM transaction input calldata. Combined with Robinhood Chain’s 100ms FCFS (First-Come, First-Served) sequencer, every inscription lands cleanly with zero frontrunning and sub-cent ETH gas.',
    docs_example_calldata: '// Example QRC-20 Mint Calldata (UTF-8 → Hex Input)',
    docs_sec_02_num: 'SECTION 02 // DEPLOY SPEC',
    docs_sec_02_title: 'Deploying QRC-20 Tickers on Robinhood Chain',
    docs_sec_02_p1:
      'To deploy a new QRC-20 inscription ticker, broadcast an EVM transaction carrying the deploy JSON calldata. Because Robinhood Chain enforces strict FCFS ordering, the very first confirmed block locks the ticker parameters permanently.',
    docs_deploy_schema: '// QRC-20 Deploy Schema',
    docs_sec_03_num: 'SECTION 03 // TURBO MINT ENGINE',
    docs_sec_03_title: 'Turbo Batch Minting (Up to 1,000x)',
    docs_sec_03_p1:
      'Quantum Hood’s batch engine encodes repeat multipliers directly into a single EVM calldata payload, enabling up to 1,000 mint operations in one atomic transaction for a fraction of a cent in L2 ETH gas.',
    docs_batch_schema: '// QRC-20 Turbo Batch Schema (10x)',
    docs_sec_04_num: 'SECTION 04 // P2P TRANSFER',
    docs_sec_04_title: 'Peer-to-Peer QRC-20 Transfers',
    docs_sec_04_p1:
      'Send any inscribed QRC-20 balance by submitting a 0 ETH Robinhood Chain transaction directly to the recipient 0x address with the transfer JSON encoded in the transaction data field.',
    docs_transfer_schema: '// QRC-20 Transfer Schema',
    docs_sec_05_num: 'SECTION 05 // QUANTUM INDEXER',
    docs_sec_05_title: 'Deterministic State & Ethereum Settlement',
    docs_sec_05_p1:
      'Quantum Hood indexers scan Robinhood Chain blocks chronologically from genesis block #1, verifying every hex-decoded UTF-8 data:, payload against max supply caps and sender balances. Double-spends, overflows, and malformed payloads are deterministically ignored.',

    // FAQ Page
    faq_badge: 'PROTOCOL INTELLIGENCE // ROBINHOOD CHAIN FAQ',
    faq_title_1: 'QUANTUM HOOD',
    faq_title_2: 'FAQ',
    faq_subtitle:
      'Everything you need to know about Quantum Hood, the QRC-20 standard, Robinhood Chain (Chain ID 4663), wallets, and calldata security.',
    faq_q1: 'What is Quantum Hood on Robinhood Chain?',
    faq_a1:
      'Quantum Hood is the first Quantum Protocol Inscription (QRC-20) launchpad, indexer, and decentralized DEX built natively for Robinhood Chain (Chain ID 4663), enabling contract-free token deployment, turbo batch minting, and peer-to-peer calldata swaps.',
    faq_q2: 'How does QRC-20 work without smart contracts?',
    faq_a2:
      'QRC-20 stores UTF-8 JSON commands (prefixed with data:,) directly inside standard EVM transaction input calldata. There is no custom Solidity bytecode to exploit, no infinite ERC-20 approvals, and no admin mint backdoors.',
    faq_q3: 'Why is Robinhood Chain ideal for Quantum Inscriptions?',
    faq_a3:
      'Built on Arbitrum Orbit Nitro with Ethereum Blobs DA, Robinhood Chain delivers ~100ms block finality, sub-cent ETH fees, and First-Come First-Served (FCFS) transaction ordering — completely eliminating MEV gas wars and bot frontrunning during hot mints.',
    faq_q4: 'Which wallets work with Quantum Hood?',
    faq_a4:
      'Robinhood Wallet, MetaMask, OKX Web3 Wallet, Rabby Wallet, Coinbase Wallet, Rainbow, Bitget Wallet, Trust Wallet, Binance Web3, Ledger, and SafePal. Quantum Hood automatically prompts to add/switch to Robinhood Chain (Chain ID 4663).',
    faq_q5: 'What gas token is used on Robinhood Chain?',
    faq_a5:
      'Robinhood Chain uses native ETH for L2 execution and L1 blob data fees. Typical QRC-20 inscription transactions cost less than 0.000005 ETH (under $0.01).',
    faq_q6: 'How do I verify my Quantum Hood inscriptions on-chain?',
    faq_a6:
      'Every QRC-20 deploy, mint, and transfer produces a permanent 0x transaction hash verifiable on the official Robinhood Chain Blockscout Explorer (robinhoodchain.blockscout.com) by inspecting the transaction UTF-8 Input Data.',

    // Footer
    footer_copyright: '© 2026 Quantum Hood Protocol · All Rights Reserved',
    footer_powered_rh: 'POWERED BY ROBINHOOD CHAIN (ID: 4663)',
    footer_built_mainnet: 'FIRST QUANTUM PROTOCOL INSCRIPTION ON ROBINHOOD',
  },
  zh: {
    // 导航
    nav_home: '首页',
    nav_mint: '铸造',
    nav_deploy: '部署',
    nav_market: '市场',
    nav_transfer: '转账',
    nav_docs: '文档',
    nav_airdrop: '空投',
    nav_wallet: '钱包',
    nav_faq: '常见问题',
    nav_connect_wallet: '连接钱包',
    nav_connecting: '连接中...',
    nav_powered_by_rh: '构建于 ROBINHOOD CHAIN',
    nav_wallet_address: 'Robinhood Chain EVM 地址',
    nav_portfolio_link: '我的量子铭文资产组合',
    nav_disconnect: '断开钱包连接',

    // 部署页面
    deploy_badge: 'QUANTUM HOOD 部署引擎 // 2026',
    deploy_exclusive: 'QRC-20 量子协议',
    deploy_title_1: '部署',
    deploy_title_2: 'QRC-20 代币',
    deploy_subtitle:
      '直接在 Robinhood Chain EVM Calldata 上初始化全新的不可篡改 QRC-20 量子协议铭文。',
    deploy_label_ticker: '1. 代币符号 (Ticker Symbol)',
    deploy_ticker_hint: '最多 8 个字母或数字字符 (例如 QHOOD, HOODI)',
    deploy_label_max: '2. 最大总供应量 (Max Supply)',
    deploy_label_limit: '3. 单笔铸造限额 (Mint Limit)',
    deploy_btn_connect: '连接 ROBINHOOD 钱包以部署',
    deploy_broadcasting: '正在 ROBINHOOD CHAIN 上广播...',
    deploy_btn_submit: '初始化 QRC-20 协议',
    deploy_success: 'QRC-20 协议已在 ROBINHOOD CHAIN 部署成功！',
    deploy_view_explorer: '在 Robinhood Blockscout 浏览器上查看',
    deploy_preview_title: '部署 CALLDATA 预览',
    deploy_preview_spec: 'QRC-20 UTF-8',
    deploy_meta_protocol: '协议标准:',
    deploy_meta_network: '所属网络:',
    deploy_meta_gateway: '执行架构:',

    // 铸造页面
    mint_badge: 'QUANTUM HOOD 发射台 // 2026',
    mint_exclusive: 'ROBINHOOD 首个量子协议铭文',
    mint_title_1: '铸造',
    mint_title_2: '量子铭文',
    mint_subtitle:
      '依托 Robinhood Chain 100ms FCFS 极速确认与超低 ETH Gas，直接将原生 QRC-20 铭文写入链上 Calldata。',
    mint_progress_title: '全网流通铸造进度',
    mint_batch_title: '选择极速批量铸造倍数',
    mint_batch_desc: '单笔 Robinhood Chain 交易最多可编码 1,000 次铭刻操作',
    mint_price_label: '铸造总费用',
    mint_unit_price: '单次铸造费用',
    mint_treasury_dest: '协议国库地址 (EVM):',
    mint_btn_connect: '连接钱包以开始铭刻',
    mint_btn_broadcasting: '正在 ROBINHOOD CHAIN 签名广播...',
    mint_btn_finished: '铸造已完成 (100%)',
    mint_btn_inscribe: '立即铭刻',
    mint_calldata_title: 'QRC-20 CALLDATA 载荷',
    mint_recent_title: 'ROBINHOOD CHAIN 实时铸造流',
    mint_live_stream: 'FCFS 实时流',
    mint_success_title: '已在 ROBINHOOD CHAIN 成功铭刻！',
    mint_view_explorer: '在 ROBINHOOD 浏览器查看',

    // 转账页面
    transfer_badge: 'QUANTUM HOOD 转账终端 // QRC-20',
    transfer_title_1: '转移',
    transfer_title_2: '量子铭文',
    transfer_subtitle:
      '将链上 QRC-20 铭文余额直接发送至 ROBINHOOD CHAIN 上的任意 0x 钱包地址',
    transfer_select_asset: '选择铭文资产',
    transfer_no_tokens:
      '此钱包尚未检测到已确认的 QRC-20 余额。您仍可在下方手动输入代币符号。',
    transfer_custom_ticker: '或手动输入代币符号 (例如 QHOOD, HOODI)',
    transfer_recipient_label: '接收方 ROBINHOOD CHAIN 地址 (0x)',
    transfer_recipient_placeholder: '0x1d817f91881979375f206bcbf8e739c35a40abed',
    transfer_amount_label: '转账数量',
    transfer_available: '可用余额:',
    transfer_value_transferred: '转账金额 (0 ETH 原生 Calldata 发送)',
    transfer_estimated_gas: '预估 Robinhood L2 Gas',
    transfer_btn_connect: '连接钱包以执行转账',
    transfer_broadcasting: '正在 ROBINHOOD CHAIN 广播转账...',
    transfer_btn_submit: '执行 QRC-20 链上转账',
    transfer_success: '转账 CALLDATA 已上链确认！',
    transfer_success_desc: '您的 Quantum Hood 铭文余额已在 Robinhood Chain 上成功转移。',
    transfer_view_explorer: '在 Robinhood 浏览器查看交易',

    // 资产组合
    portfolio_badge: 'ROBINHOOD CHAIN // CHAIN ID 4663',
    portfolio_shielded: '已连接 EVM 钱包',
    portfolio_title_1: '我的量子',
    portfolio_title_2: '资产组合',
    portfolio_subtitle: '去中心化 QRC-20 铭文资产与 ROBINHOOD CHAIN 实时账本',
    portfolio_btn_mint: '继续铸造',
    portfolio_btn_transfer: '发起转账',
    portfolio_not_connected_title: 'ROBINHOOD CHAIN 钱包未连接',
    portfolio_not_connected_desc:
      '请连接 Robinhood Wallet、MetaMask、OKX Web3 或 Rabby 钱包以查看您在 Chain ID 4663 上的 QRC-20 铭文资产与链上账本。',
    portfolio_btn_connect: '连接 ROBINHOOD 钱包',
    portfolio_btn_install: '钱包选择器',
    portfolio_tile_balance: 'ROBINHOOD ETH 余额',
    portfolio_tile_inscribed: '持有 QRC-20 种类',
    portfolio_tile_txs: '链上广播笔数',
    portfolio_tile_address: '已连接 0x 地址',
    portfolio_assets_title: '已铭刻资产余额',
    portfolio_no_assets: '当前钱包地址暂未检测到已确认的 QRC-20 铭文代币。',
    portfolio_activity_title: '链上 CALLDATA 交易日志',
    portfolio_tab_all: '全部活动',
    portfolio_tab_mint: '铭文铸造',
    portfolio_tab_transfer: '转账记录',
    portfolio_no_txs: '当前钱包地址暂无匹配的交易记录。',
    portfolio_no_txs_sub:
      '您在 Robinhood Chain 上的部署、铸造与转账将自动索引并显示在此处。',
    portfolio_view_calldata: '查看载荷',
    portfolio_hide_calldata: '收起载荷',

    // 文档页面
    docs_badge: 'QUANTUM HOOD // QRC-20 架构与技术规范',
    docs_title_1: 'QUANTUM HOOD',
    docs_title_2: '协议文档',
    docs_subtitle:
      'Robinhood Chain (Arbitrum Orbit Nitro L2, Chain ID 4663) 首个量子协议铭文标准 QRC-20 完整技术蓝图。',
    docs_tab_overview: '概述与 QRC-20',
    docs_tab_overview_desc: 'Robinhood 首个量子协议铭文',
    docs_tab_deploy: '部署规范',
    docs_tab_deploy_desc: '初始化不可篡改的 JSON 代币',
    docs_tab_mint: '极速铸造引擎',
    docs_tab_mint_desc: '1000 倍批量铭刻与 FCFS 排序',
    docs_tab_transfer: '点对点转账',
    docs_tab_transfer_desc: '零合约 0x Calldata 原生转账',
    docs_tab_indexing: '量子索引器',
    docs_tab_indexing_desc: '确定性状态验证与以太坊结算',
    docs_sec_01_num: '章节 01 // 协议概览',
    docs_sec_01_title: '什么是 Robinhood Chain 上的 Quantum Hood 与 QRC-20？',
    docs_sec_01_p1:
      'Quantum Hood 是专为 Robinhood Chain (Chain ID 4663) 打造的第一个量子协议铭文标准，底层基于 Arbitrum Orbit Nitro 与以太坊 Blobs 数据可用性层。',
    docs_sec_01_p2:
      'QRC-20 不部署具有管理员权限或漏洞攻击面的复杂智能合约，而是直接将确定性 UTF-8 JSON 载荷写入 EVM 交易 Calldata 中，结合 Robinhood Chain 100ms FCFS 先到先得排序器，彻底杜绝抢跑与高昂 Gas 战。',
    docs_example_calldata: '// QRC-20 铸造 Calldata 示例 (UTF-8 → Hex)',
    docs_sec_02_num: '章节 02 // 部署规范',
    docs_sec_02_title: '在 Robinhood Chain 上部署 QRC-20 代币',
    docs_sec_02_p1:
      '发送包含部署 JSON 载荷的 EVM 交易即可初始化新代币。在 FCFS 排序机制下，首笔确认区块将永久锁定代币参数。',
    docs_deploy_schema: '// QRC-20 部署 Schema',
    docs_sec_03_num: '章节 03 // 极速批量铸造',
    docs_sec_03_title: '高达 1,000 倍极速批量铭刻',
    docs_sec_03_p1:
      'Quantum Hood 批量引擎可将最多 1,000 次铸造操作编码至单笔 EVM 交易的 Calldata 中，仅需不足 1 美分的 L2 ETH 手续费。',
    docs_batch_schema: '// QRC-20 极速批量 Schema (10x)',
    docs_sec_04_num: '章节 04 // 点对点转账',
    docs_sec_04_title: '点对点 QRC-20 铭文转账',
    docs_sec_04_p1:
      '直接向接收方 0x 地址发起一笔附带转账 JSON Calldata 的 0 ETH 交易，即可完成零合约点对点资产转移。',
    docs_transfer_schema: '// QRC-20 转账 Schema',
    docs_sec_05_num: '章节 05 // 量子索引引擎',
    docs_sec_05_title: '确定性状态计算与以太坊安全结算',
    docs_sec_05_p1:
      'Quantum Hood 索引器从创世区块按时间顺序解析所有 data:, Calldata 记录，严格校对发行总量与账户余额，自动过滤双花与无效交易。',

    // 常见问题
    faq_badge: '协议情报 // ROBINHOOD CHAIN 常见问题',
    faq_title_1: 'QUANTUM HOOD',
    faq_title_2: '常见问题',
    faq_subtitle:
      '关于 Quantum Hood、QRC-20 协议标准、Robinhood Chain (Chain ID 4663)、钱包接入及安全性的全部解答。',
    faq_q1: '什么是 Robinhood Chain 上的 Quantum Hood？',
    faq_a1:
      'Quantum Hood 是 Robinhood Chain (Chain ID 4663) 上首个量子协议铭文 (QRC-20) 发射台、索引器与去中心化交易所，支持零合约部署、极速批量铸造和点对点 Calldata 交易。',
    faq_q2: 'QRC-20 如何在没有智能合约的情况下运作？',
    faq_a2:
      'QRC-20 将以 data:, 开头的标准 UTF-8 JSON 指令直接写入 EVM 交易 Calldata 中，无任何智能合约漏洞、无无限授权风险、无管理员后门。',
    faq_q3: '为什么 Robinhood Chain 最适合运行量子铭文？',
    faq_a3:
      'Robinhood Chain 基于 Arbitrum Orbit Nitro 与以太坊 Blobs DA，拥有 ~100ms 极速出块、低于 $0.01 的 ETH 手续费以及 FCFS 抗抢跑排序机制。',
    faq_q4: '支持哪些钱包连接 Quantum Hood？',
    faq_a4:
      '支持 Robinhood Wallet、MetaMask、OKX Web3、Rabby、Coinbase Wallet、Rainbow、Bitget、Trust Wallet、Binance Web3、Ledger 及 SafePal，连接时自动添加/切换至 Robinhood Chain (4663)。',
    faq_q5: 'Robinhood Chain 使用什么 Gas 代币？',
    faq_a5:
      'Robinhood Chain 原生使用 ETH 支付 L2 执行与 L1 数据费用，单笔 QRC-20 铭文交易 Gas 低于 0.000005 ETH。',
    faq_q6: '如何在链上验证我的 Quantum Hood 铭文？',
    faq_a6:
      '每笔 QRC-20 交易都会生成永久 0x 哈希，可随时在官方 Robinhood Chain Blockscout 浏览器 (robinhoodchain.blockscout.com) 查看 UTF-8 Input Data。',

    // 页脚
    footer_copyright: '© 2026 Quantum Hood Protocol · 保留所有权利',
    footer_powered_rh: '由 ROBINHOOD CHAIN (ID: 4663) 驱动',
    footer_built_mainnet: 'ROBINHOOD 首个量子协议铭文',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('quantum_hood_lang') as Language;
    if (saved && (saved === 'en' || saved === 'zh')) {
      queueMicrotask(() => setLanguageState(saved));
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('quantum_hood_lang', lang);
  };

  const t = (key: string): string => {
    const currentDict = translations[language];
    if (currentDict && key in currentDict) {
      return (currentDict as Record<string, string>)[key];
    }
    return (translations.en as Record<string, string>)[key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{ language, lang: language, setLanguage, setLang: setLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
