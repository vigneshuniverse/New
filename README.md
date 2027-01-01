# Vignesh Universe – Structured Website Package

**Live Website:** https://vigneshuniverse.github.io/Final/

**Owner:** Vignesh A  
**Location:** Chennai, Tamil Nadu, India  
**Phone / WhatsApp:** +91 7448357381  
**Founder Email:** founder.vigneshuniverse1@gmail.com

## Project Overview

A Multi-Page Website For Vignesh Universe And Its Five Business Sections. The Existing Website Design, Page Content, Navigation, Images, And Core Features Are Preserved. HTML, CSS, JavaScript, Configuration, And Google Apps Script Files Are Kept Separate For Easier Future Updates.

## Main Features

- Responsive Multi-Page Website
- Updated Gold Crowned Lion Profile Image And Favicon
- Five Business Sections And Service Pages
- Enquiry Forms That Prepare A WhatsApp Message
- Shopping Catalogue With Product Categories And Product Management
- Google Apps Script Admin Panel
- Privacy Policy And Independent-Service Disclaimer
- No Visitor Counter Or Visitor-Tracking Spreadsheet
- No Google Forms Or Enquiry-Submission Sheets

## Folder Structure

```text
Final-main/
├── Assets/
│   ├── Css/                 # Page Stylesheets
│   ├── Images/              # Website Images, Profile And Icons
│   └── Js/
│       ├── Config.js        # Apps Script And Admin URLs
│       ├── Script.js        # Navigation, FAQs And WhatsApp Forms
│       └── Shopping.js      # Shopping Catalogue
├── Google-Apps-Script/
│   ├── Code.gs              # Shopping Data And Admin Backend
│   ├── Admin.html           # Admin Dashboard Interface
│   └── Setup-Guide.md       # Backend Deployment Instructions
├── Privacy-Policy.html
├── Shopping.html
├── index.html
└── README.md
```

## Enquiry Form Behaviour

Website Enquiry Forms Do Not Submit To Google Sheets Or Email. When A Visitor Submits A Form, The Browser Opens WhatsApp With The Entered Details. The Visitor Must Review The Message And Press **Send** In WhatsApp. If WhatsApp Is Not Installed, The Browser May Open WhatsApp Web Or Ask The Visitor To Choose An App.

## Google Sheets – Shopping Catalogue Only

The Apps Script Backend Creates And Uses Only These Two Catalogue Tabs:

| Sheet Tab | Purpose |
|---|---|
| Categories | Product Category Names, Display Order And Active Status |
| Products | Product Name, Description, Price, Image URL And Active Status |

No Enquiry, Contact, Service-Request, Or Visitor-Tracking Sheets Are Created By This Version.

**Legacy Data Warning:** If Your Existing Spreadsheet Contains Old Enquiry Or Visitor Tabs, Back Them Up First. Then Open The Apps Script Editor And Manually Run `cleanupOldSheetsKeepShoppingOnly()` Once To Keep Only `Categories` And `Products`. This Deletes Other Tabs In That Spreadsheet And Cannot Be Undone From The Script.

## Configure The Backend

1. Sign In To Google With `founder.vigneshuniverse1@gmail.com`.
2. Open Your Existing Google Apps Script Project.
3. Replace `Code.gs` With The New `Google-Apps-Script/Code.gs`.
4. Keep Or Recreate The HTML File Named `Admin` And Paste `Google-Apps-Script/Admin.html`.
5. Save The Project.
6. Deploy As A Web App. Use **Execute As: Me**. Set Access As Required For Your Admin And Public Product-Read Setup.
7. Copy The Web App URL Into Both `APPS_SCRIPT_URL` And `ADMIN_PANEL_URL` In `Assets/Js/Config.js`.
8. Test The Shopping Page And Admin Login Before Publishing.

**Admin Security Note:** The Admin Script Checks The Signed-In Google Account Against The Founder Email. Google Apps Script Identity Behaviour Depends On Deployment And Account Settings. Test Access In A Private Browser Session And Do Not Treat A Hidden Admin Link As Security.

## Email Addresses

- Founder: founder.vigneshuniverse1@gmail.com
- Vignesh Digital Hub: vigneshdigitalhub@gmail.com
- Vignesh Digital Electronics Service: vigneshdigitalservice@gmail.com
- Vignesh Pixel Works: vigneshpixelworks@gmail.com
- Vignesh Digital Marketing: vigneshdigitalmarketer@gmail.com
- Vignesh Technologies: vigneshtechnologies@gmail.com

These Addresses Are Displayed As Contact Details Where Applicable. Website Enquiry Forms Open WhatsApp; They Do Not Automatically Send Email.

## Update The Website Later

- Change Page Content In The Relevant `.html` File.
- Change Page Design In The Matching File Under `Assets/Css/`.
- Change Common Navigation And WhatsApp Form Behaviour In `Assets/Js/Script.js`.
- Change Shopping Catalogue Behaviour In `Assets/Js/Shopping.js`.
- Change Backend URLs In `Assets/Js/Config.js`.
- Change Product And Admin Logic In `Google-Apps-Script/Code.gs`.
- Change Admin Dashboard Layout In `Google-Apps-Script/Admin.html`.

## Legal And Approval Notice

The Privacy Policy Is A General Website Notice, Not A Legal Opinion Or Government Compliance Certificate. The Website Does Not Claim Any Government, Regulatory, Banking, Telecom, Transport, Or Third-Party Approval Or Affiliation Unless A Specific Valid Authorization Is Separately Obtained And Disclosed. Do Not Display The Registered Trademark Symbol **®** Unless The Relevant Mark Is Registered. Obtain Legal Advice And Any Required Licences Before Offering Regulated Services.

## Deployment

Upload The Contents Of This Project Folder To The Existing GitHub Repository And Preserve The Repository's Existing GitHub Pages Configuration. Test The Homepage, All Service Pages, WhatsApp Form Links, Shopping Catalogue, Admin Login, Privacy Policy, Profile Image, And Favicon After Deployment.
