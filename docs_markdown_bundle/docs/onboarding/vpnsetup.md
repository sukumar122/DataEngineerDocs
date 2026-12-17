---
id: vpn-setup
title: VPN Setup Guide
description: Documentation for VPN installation, configuration, and connection verification. Currently implemented using WireGuard.
slug: /vpn-setup
sidebar_position: 3
---

## About

A **Virtual Private Network (VPN)** is used to securely connect to internal systems and services by creating an encrypted tunnel between your device and the private network.

Currently, our VPN implementation uses **WireGuard**, a modern, fast, and secure VPN solution known for its simplicity, strong cryptography, and high performance. If the VPN technology changes in the future, this document will be updated accordingly.

---

## Install

At present, the VPN client used is **WireGuard**.

Download and install WireGuard from the official website:

👉 https://www.wireguard.com/install/

Choose the installer based on your operating system and complete the installation.

---

## Ask for VPN Configuration

After installing the VPN client, request the **VPN configuration file** from the administrator.

- The configuration file will be **shared separately by Surendra**
- This file is required to establish the VPN connection

---

## Configure VPN Client (Current: WireGuard)

1. Open the **WireGuard** application
2. Click on **“Import tunnel from file”**
3. Select the configuration file provided by the administrator
4. Import the configuration successfully

---

## Activate VPN

1. Select the imported VPN tunnel
2. Click on **“Activate”**
3. Confirm the VPN status shows **Connected**

---

## Test VPN

Once the VPN is active, keep the connection enabled and proceed to verify access to internal services.

---

## Verify VPN Connection

Verify the VPN connection by accessing the following internal URLs in your browser:

- http://demo.k8s.lan
- https://argo.k8s.lan

If both links open successfully, the VPN connection is working correctly.

---

## Notes

- VPN must be **connected** before accessing internal applications
- VPN connection is required for **SSH access and environment setup**
- If the links do not open, verify VPN status or contact support

## Troubleshooting
 
 ### VPN shows “Connected” but sites don’t open

 - Make sure you imported the correct VPN config file

 - Turn the VPN off and then on again

 - Check that WireGuard is running

### VPN not connecting / config not importing

 - Make sure the config file is not renamed or damaged

 - Ask your admin for a new config file

 - Check that WireGuard is running and the tunnel is turned on

### VPN worked before but stopped

 - The config may have expired

 - Ask your admin for a new config

 - Restart WireGuard and import the config again
 