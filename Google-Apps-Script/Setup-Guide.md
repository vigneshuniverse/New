# Google Apps Script Setup Guide

This Backend Is For The Shopping Catalogue And Admin Panel Only. It Does Not Store Website Enquiries And Does Not Track Visitors.

## 1. Update The Apps Script Project

1. Sign In With `founder.vigneshuniverse1@gmail.com`.
2. Open Your Existing Apps Script Project.
3. Replace The Contents Of `Code.gs` With `Google-Apps-Script/Code.gs`.
4. Create Or Keep An HTML File Named Exactly `Admin`.
5. Paste The Contents Of `Google-Apps-Script/Admin.html` Into That HTML File.
6. Save The Project.

## 2. Google Spreadsheet Structure

The Script Creates A Spreadsheet Named `VigneshUniverse-Data` If Needed. It Creates Only:

| Tab | Columns |
|---|---|
| Categories | Id, Name, Order, Active |
| Products | Id, CategoryId, Name, Description, Price, ImageUrl, Active, Created |

The Spreadsheet Is Used To Maintain Shopping Categories And Products. Enquiry Forms Do Not Write To This Spreadsheet.

### Optional One-Time Legacy Cleanup

If Your Existing Spreadsheet Has Old Contact, Service, Or Visitor Tabs:

1. Make A Backup Of The Spreadsheet First.
2. In Apps Script, Select `cleanupOldSheetsKeepShoppingOnly`.
3. Run It Manually And Approve The Requested Permissions.
4. Confirm That Only `Categories` And `Products` Remain.

**Warning:** This Deletes Every Other Tab In That Spreadsheet. Do Not Run It If You Need Any Old Records.

## 3. Deploy As A Web App

1. Select **Deploy → New Deployment**.
2. Choose **Web App**.
3. Set **Execute As** To **Me**.
4. Choose An Access Setting That Allows Your Shopping Page To Read Product Data And Allows Your Founder Account To Use Admin Features.
5. Deploy And Complete Google Authorization.
6. Copy The Web App URL.

Google May Change The Exact Access Options. Test Public Product Loading And Founder Admin Login Before Launch.

## 4. Connect The Website

Open `Assets/Js/Config.js` And Set Both Values To Your Deployed Web App URL:

```js
window.APPS_SCRIPT_URL = 'PASTE_YOUR_DEPLOYED_WEB_APP_URL_HERE';
window.ADMIN_PANEL_URL = 'PASTE_YOUR_DEPLOYED_WEB_APP_URL_HERE';
```

Save And Upload The Website Files To GitHub Pages.

## 5. Test Before Publishing

- Open `Shopping.html` And Confirm Categories And Products Load.
- Open Admin Login While Signed In With `founder.vigneshuniverse1@gmail.com`.
- Add A Test Category And Product.
- Edit And Delete The Test Entries.
- Confirm Website Enquiry Forms Open WhatsApp With A Prepared Message.
- Confirm No Enquiry Or Visitor Tabs Are Being Created.

## Admin Account

The Founder Email Configured In `Code.gs` Is:

`founder.vigneshuniverse1@gmail.com`

The Admin Check Uses The Google Account Email Reported By Apps Script. Account Visibility Depends On Deployment And Google Workspace Settings. Verify This Behaviour With Your Actual Deployment Before Relying On It.
