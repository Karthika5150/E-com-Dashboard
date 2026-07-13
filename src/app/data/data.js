import {
    ShoppingCart, PiggyBank, CloudDownload, Moon, Sun,
    SunMoon,
} from "lucide-react";
import Img1 from '../../../public/assets/img1.png';
import Img2 from '../../../public/assets/img2.png';
import Img3 from '../../../public/assets/img3.png';
import Img4 from '../../../public/assets/img4.png';
import Img5 from '../../../public/assets/img5.png';
import Img6 from '../../../public/assets/img6.png';
import Img7 from '../../../public/assets/img7.png';
import Img8 from '../../../public/assets/img8.png';
import Img9 from '../../../public/assets/google.svg';
import Img10 from '../../../public/assets/instagram.svg';
import Img11 from '../../../public/assets/linkedin.svg';
import Img12 from '../../../public/assets/dribble.svg';
import Img13 from '../../../public/assets/messenger.svg';
import Img14 from '../../../public/assets/meta.svg'
import Img15 from '../../../public/assets/telegram.svg';
import Img16 from '../../../public/assets/x.svg'
import Img17 from '../../../public/assets/whatsapp.svg';
import Img18 from '../../../public/assets/snapchat.svg';
import Img19 from '../../../public/assets/chrome.svg';
import Img20 from '../../../public/assets/firefox.svg';
import Img21 from '../../../public/assets/safari.svg';
import Img22 from '../../../public/assets/brave.svg';
import Img23 from '../../../public/assets/opera.svg';
import Img24 from '../../../public/assets/tor.svg';
import Img25 from '../../../public/assets/edge.svg';
import Img26 from '../../../public/assets/globe.svg';
import Img27 from '../../../public/assets/us.svg';
import Img28 from '../../../public/assets/in.svg';
import Img29 from '../../../public/assets/br.svg';
import Img30 from '../../../public/assets/ca.svg';
import Img31 from '../../../public/assets/user.jpg';

import Img32 from '../../../public/assets/img9.png';
import Img33 from '../../../public/assets/img10.png';
import Img34 from '../../../public/assets/img11.png';
import Img35 from '../../../public/assets/img12.png';
import Img36 from '../../../public/assets/img13.png';
import Img37 from '../../../public/assets/img14.png';
import Img38 from '../../../public/assets/img15.png';
import Img39 from '../../../public/assets/img16.png';
import Img40 from '../../../public/assets/img17.png';
import Img41 from '../../../public/assets/img18.png';
import Img42 from '../../../public/assets/img19.png';
import Img43 from '../../../public/assets/img20.png';
import Img44 from '../../../public/assets/img21.png';
import Img45 from '../../../public/assets/img22.png';
import Img46 from '../../../public/assets/img23.png';
import Img47 from '../../../public/assets/img24.png';
import Img48 from '../../../public/assets/img25.png';
import Img49 from '../../../public/assets/img26.png';
import Img50 from '../../../public/assets/img27.png';
import Img51 from '../../../public/assets/img28.png';
import Img52 from '../../../public/assets/img29.png';
import Img53 from '../../../public/assets/img30.png';
import Img54 from '../../../public/assets/img31.png';
import Img55 from '../../../public/assets/img32.png';
import Img56 from '../../../public/assets/img33.png';

import Img57 from '../../../public/assets/img46.png';
import Img58 from '../../../public/assets/img35.png';
import Img59 from '../../../public/assets/img36.png';
import Img60 from '../../../public/assets/img37.png';
import Img61 from '../../../public/assets/img38.png';
import Img62 from '../../../public/assets/img39.png';
import Img63 from '../../../public/assets/img40.png';
import Img64 from '../../../public/assets/img41.png';
import Img65 from '../../../public/assets/img42.png';
import Img66 from '../../../public/assets/img43.png';
import Img67 from '../../../public/assets/img44.png';
import Img68 from '../../../public/assets/img45.png';
import Img69 from '../../../public/assets/img46.png';
import Img70 from '../../../public/assets/img47.png';
import Img71 from '../../../public/assets/img48.png';
import Img72 from '../../../public/assets/img49.png';
import Img73 from '../../../public/assets/img50.png';
import Img74 from '../../../public/assets/img51.png';
import Img75 from '../../../public/assets/img52.png';
import Img76 from '../../../public/assets/img53.png';
import Img77 from '../../../public/assets/us.svg';
import Img78 from '../../../public/assets/de.svg';
import Img79 from '../../../public/assets/it.svg';
import Img80 from '../../../public/assets/es.svg';
import Img81 from '../../../public/assets/ru.svg';
import Img82 from '../../../public/assets/in.svg';
import Img83 from '../../../public/assets/sa.svg';

export const NavData = [
    {
        id: 0,
        Title: 'MAIN',
        sub: [{
            id: 0,
            title: 'Dashboards', subTitle: [
                { id: 0, title: 'Ecommerce', type: [], href: '/' },
                { id: 1, title: 'Analytics', type: [], href: 'analytics' },
                { id: 2, title: 'CRM', type: [], href: 'crm' },
                { id: 3, title: 'Finance', type: [], href: 'finance' },
                { id: 4, title: 'Projects', type: [], href: 'projects' },
            ]
        }]
    },
    {
        id: 1,
        Title: 'APPS',
        sub: [{
            id: 1,
            title: 'Ecommerce', subTitle: [
                {
                    id: 0, title: 'Products',
                    type: [
                        { id: 0, typename: 'Products' },
                        { id: 1, typename: 'Products grid' },
                        { id: 2, typename: 'Product details' },
                        { id: 3, typename: 'Add product' },
                    ]
                },
                { id: 1, title: 'Categories' },
                {
                    id: 2, title: 'Orders',
                    type: [
                        { id: 0, typename: 'Orders' },
                        { id: 1, typename: 'Order details' },
                        { id: 2, typename: 'Add / Edit order' },
                    ]
                },
                { id: 3, title: 'Customers' },
                { id: 4, title: 'Cart' },
                { id: 5, title: 'Products' },
                { id: 6, title: 'Checkout' },
                {
                    id: 7, title: 'Sellers',
                    type: [
                        { id: 0, typename: 'Sellers' },
                        { id: 1, typename: 'Seller details' },
                    ]
                },
                { id: 8, title: 'Refunds' },
                { id: 9, title: 'Reviews' },
                {
                    id: 10, title: 'Inventory',
                    type: [
                        { id: 0, typename: 'Warehouse' },
                        { id: 1, typename: 'Product stocks' },
                        { id: 2, typename: 'Purchased orders' },
                    ]
                },
                {
                    id: 11, title: 'Reports', type: [
                        { id: 0, typename: 'Product views' },
                        { id: 1, typename: 'Sales' },
                    ]
                },
                { id: 12, title: 'attributes' },
                { id: 13, title: 'Settings' },
            ]
        },
        { id: 2, title: 'Chat', subTitle: [] },
        {
            id: 3,
            title: 'Projects', subTitle: [
                {
                    id: 0, title: 'My projects',
                    type: [],
                },
                {
                    id: 1, title: 'Project List',
                    type: [],
                },
                {
                    id: 2, title: 'View project',
                    type: [],
                },
                {
                    id: 3, title: 'Kanban project',
                    type: [],
                },
                {
                    id: 4, title: 'Team board',
                    type: [],
                },
                {
                    id: 5, title: 'Activity steam',
                    type: [],
                },
            ]
        },
        {
            id: 4,
            title: 'Tasks', subTitle: [
                {
                    id: 0, title: 'Task list',
                    type: [],
                },
                {
                    id: 1, title: 'Task details',
                    type: [],
                },
                {
                    id: 2, title: 'Create task',
                    type: [],
                },

            ]
        },
        {
            id: 5,
            title: 'Invoice', subTitle: [
                {
                    id: 0, title: 'Invoice',
                    type: [],
                },
                {
                    id: 1, title: 'Single invoice',
                    type: [],
                },
                {
                    id: 2, title: 'New Invoice',
                    type: [],
                },

            ]
        },
        {
            id: 6,
            title: 'CRM', subTitle: [
                {
                    id: 0, title: 'Contacts',
                    type: [],
                },
                {
                    id: 1, title: 'Opportunites',
                    type: [],
                },
                {
                    id: 2, title: 'Deals',
                    type: [],
                },
                {
                    id: 3, title: 'Leads',
                    type: [],
                },
                {
                    id: 4, title: 'Pipeline',
                    type: [],
                },
                {
                    id: 5, title: 'Campaign',
                    type: [],
                },
                {
                    id: 6, title: 'Proposals',
                    type: [],
                },
                {
                    id: 7, title: 'Estimations',
                    type: [],
                },
                {
                    id: 8, title: 'Customers',
                    type: [],
                },
                {
                    id: 9, title: 'Activities',
                    type: [],
                },
            ]
        },
        {
            id: 7, title: 'Users', subTitle: [
                {
                    id: 0, title: 'Contact',
                    type: [],
                },
                {
                    id: 1, title: 'Profile',
                    type: [],
                },
                {
                    id: 2, title: 'Account settings',
                    type: [],
                },
                {
                    id: 3, title: 'Roles',
                    type: [],
                },
                {
                    id: 4, title: 'Role details',
                    type: [],
                },
                {
                    id: 5, title: 'Permissions',
                    type: [],
                },

            ]
        },
        {
            id: 8, title: 'Finance', subTitle: [
                {
                    id: 0, title: 'Expenses',
                    type: [
                        { id: 0, typename: 'Expenses' },
                        { id: 1, typename: 'Expenses category' },

                    ]
                },
                {
                    id: 1, title: 'Income',
                    type: [],
                },
                {
                    id: 2, title: 'Transactions',
                    type: [],
                },
                {
                    id: 3, title: 'Bank & Cards',
                    type: [],
                }
            ]
        },
        {
            id: 9, title: 'HRM', subTitle: [
                {
                    id: 0, title: 'Staffs',
                    type: [
                        { id: 0, typename: 'Staff List' },
                        { id: 1, typename: 'Staff Profile' },
                        { id: 2, typename: 'Add Staffs' },
                    ]
                },
                {
                    id: 1, title: 'Departments',
                    type: [],
                },
                {
                    id: 2, title: 'Attendance',
                    type: [],
                },
                {
                    id: 3, title: 'Leaves',
                    type: [
                        { id: 0, typename: 'Leaves' },
                        { id: 1, typename: 'Add Leave' },
                    ]
                }, {
                    id: 4, title: 'Holidays',
                    type: [],
                },
                {
                    id: 5, title: 'Payroll',
                    type: [],
                }, {
                    id: 6, title: 'Create Salary Slip',
                    type: [],
                },
            ]
        },
        {
            id: 10, title: 'Email', subTitle: [
                {
                    id: 0, title: 'Inbox',
                    type: []
                },
                {
                    id: 1, title: 'Details',
                    type: [],
                },
                {
                    id: 2, title: 'Compose',
                    type: [],
                },
            ]
        },
        {
            id: 11, title: 'Support Center', subTitle: [
                {
                    id: 0, title: 'Ticket List',
                    type: []
                },
                {
                    id: 1, title: 'Ticket Details',
                    type: [],
                },
                {
                    id: 2, title: 'New Ticket',
                    type: [],
                },
            ]
        },
        {
            id: 12, title: 'Promo', subTitle: [
                {
                    id: 0, title: 'Coupons',
                    type: []
                },
                {
                    id: 1, title: 'Gift Cards',
                    type: [],
                },
                {
                    id: 2, title: 'Discounts',
                    type: [],
                },
            ]
        },
        {
            id: 13, title: 'More Apps', subTitle: [
                {
                    id: 0, title: 'Socila Feed',
                    type: []
                },
                {
                    id: 1, title: 'Pro AI',
                    type: [],
                },
                {
                    id: 2, title: 'File Manager',
                    type: [],
                },
                {
                    id: 3, title: 'Calendar',
                    type: []
                },
                {
                    id: 4, title: 'Companies',
                    type: [],
                },
                {
                    id: 5, title: 'Todo',
                    type: [],
                },
                {
                    id: 6, title: 'Pin Board',
                    type: []
                },
                {
                    id: 7, title: 'Clients',
                    type: [],
                },
                {
                    id: 8, title: 'Outlook View',
                    type: [],
                },
                {
                    id: 9, title: 'Vote List',
                    type: []
                },
                {
                    id: 10, title: 'Issue Tracker',
                    type: [],
                },
                {
                    id: 11, title: 'API Keys',
                    type: [],
                },
                {
                    id: 12, title: 'Manage Apps',
                    type: [],
                },
            ]
        },
        {
            id: 14, title: 'Blog', subTitle: [
                {
                    id: 0, title: 'Blog List',
                    type: []
                },
                {
                    id: 1, title: 'Blog Grid',
                    type: [],
                },
                {
                    id: 2, title: 'Article',
                    type: [],
                },
                {
                    id: 3, title: 'Add Article',
                    type: []
                },

            ]
        },
        {
            id: 15, title: 'Forum', subTitle: [
                {
                    id: 0, title: 'Forum View',
                    type: []
                },
                {
                    id: 1, title: 'Forum Post',
                    type: [],
                },

            ]
        },
        ]
    },
    {
        id: 2,
        Title: 'CUSTOM PAGES',
        sub: [{
            id: 16, title: 'Pages', subTitle: [
                { id: 0, title: 'About Us', type: [] },
                { id: 1, title: 'Contact Us', type: [] },
                { id: 2, title: 'Pricing', type: [] },
                { id: 3, title: 'Empty Page', type: [] },
                { id: 4, title: 'Timeline', type: [] },
                { id: 5, title: 'Gallery', type: [] },
                { id: 6, title: 'FAQ', type: [] },
                { id: 7, title: 'Sitemap', type: [] },
                { id: 8, title: 'Search Results', type: [] },
                { id: 9, title: 'Coming Soon', type: [] },
                { id: 10, title: 'Privacy Policy', type: [] },
                { id: 11, title: 'Terms & Conditions', type: [] },
            ]
        },
        {
            id: 17, title: 'Plugins', subTitle: [
                { id: 0, title: 'Sortable List', type: [] },
                { id: 1, title: 'PDF Viewer', type: [] },
                { id: 2, title: 'I18 Support', type: [] },
                { id: 3, title: 'Sweet Alerts', type: [] },
                { id: 4, title: 'Idle Timer', type: [] },
                { id: 5, title: 'Password Meter', type: [] },
                { id: 6, title: 'Clipboard', type: [] },
                { id: 7, title: 'Tree View', type: [] },
                { id: 8, title: 'Masonry', type: [] },
                { id: 9, title: 'Tour', type: [] },
                { id: 10, title: 'Animation', type: [] },
                { id: 11, title: 'Video Player', type: [] },
            ]
        },
        {
            id: 18, title: 'Authentication', subTitle: [
                {
                    id: 0, title: 'Basic', type: [
                        { id: 0, typename: 'Sign In' },
                        { id: 1, typename: 'Sign Up' },
                        { id: 2, typename: 'Reset Password' },
                        { id: 3, typename: 'New Password' },
                        { id: 4, typename: 'Two Factor' },
                        { id: 5, typename: 'Lock Screen' },
                        { id: 6, typename: 'Success Mail' },
                        { id: 7, typename: 'Login with PIN' },
                        { id: 8, typename: 'Delete Account' },
                    ]
                },
                {
                    id: 1, title: 'Card', type: [
                        { id: 0, typename: 'Sign In' },
                        { id: 1, typename: 'Sign Up' },
                        { id: 2, typename: 'Reset Password' },
                        { id: 3, typename: 'New Password' },
                        { id: 4, typename: 'Two Factor' },
                        { id: 5, typename: 'Lock Screen' },
                        { id: 6, typename: 'Success Mail' },
                        { id: 7, typename: 'Login with PIN' },
                        { id: 8, typename: 'Delete Account' },
                    ]
                },
                {
                    id: 2, title: 'Split', type: [
                        { id: 0, typename: 'Sign In' },
                        { id: 1, typename: 'Sign Up' },
                        { id: 2, typename: 'Reset Password' },
                        { id: 3, typename: 'New Password' },
                        { id: 4, typename: 'Two Factor' },
                        { id: 5, typename: 'Lock Screen' },
                        { id: 6, typename: 'Success Mail' },
                        { id: 7, typename: 'Login with PIN' },
                        { id: 8, typename: 'Delete Account' },
                    ]
                },
                {
                    id: 3, title: 'Error Pages', type: [
                        { id: 0, typename: '400 Bad Request' },
                        { id: 1, typename: '401 Bad Request' },
                        { id: 2, typename: '403 Bad Request' },
                        { id: 3, typename: '404 Bad Request' },
                        { id: 4, typename: '408 Bad Request' },
                        { id: 5, typename: '500 Bad Request' },
                        { id: 6, typename: 'Maintenance' },
                    ]
                },

            ]
        }
        ],
    },
    {
        id: 3,
        Title: 'LAYOUTS',
        sub: [{
            id: 19, title: 'Layout Options', subTitle: [
                { id: 0, title: 'Horizontal', type: [] },
                { id: 1, title: 'Boxed', type: [] },
                { id: 2, title: 'Scrollable', type: [] },
                { id: 3, title: 'Compact', type: [] },
                { id: 4, title: 'Preloader', type: [] },
            ]
        },
        {
            id: 20, title: 'Sidebars', subTitle: [
                { id: 0, title: 'Light Menu', type: [] },
                { id: 1, title: 'Gradient Menu', type: [] },
                { id: 2, title: 'Gray Menu', type: [] },
                { id: 3, title: 'Image Menu', type: [] },
                { id: 4, title: 'Compact Menu', type: [] },
                { id: 5, title: 'On Hover Menu', type: [] },
                { id: 6, title: 'Offcanvas Menu', type: [] },
                { id: 7, title: 'No Icons with Lines', type: [] },
                { id: 8, title: 'Sidebar with Lines', type: [] },
            ]
        },
        {
            id: 21, title: 'Topbar', subTitle: [
                { id: 0, title: 'Dark Topbar', type: [] },
                { id: 1, title: 'Gray Topbar', type: [] },
                { id: 2, title: 'Gradient Topbar', type: [] },

            ]
        },
        ],
    },
    {
        id: 4,
        Title: 'COMPONENTS',
        sub: [{
            id: 22, title: 'Base UI', subTitle: [
                { id: 0, title: 'Accordions', type: [] },
                { id: 1, title: 'Alerts', type: [] },
                { id: 2, title: 'Buttons', type: [] },
                { id: 3, title: 'Badges', type: [] },
                { id: 4, title: 'Colors', type: [] },
                { id: 5, title: 'Breadcrumb', type: [] },
                { id: 6, title: 'Cards', type: [] },
                { id: 7, title: 'Carousel', type: [] },
                { id: 8, title: 'Collapse', type: [] },
                { id: 9, title: 'Images', type: [] },
                { id: 10, title: 'Dropdwons', type: [] },
                { id: 11, title: 'Videos', type: [] },
                { id: 12, title: 'Grid Options', type: [] },
                { id: 13, title: 'Links', type: [] },
                { id: 14, title: 'List Group', type: [] },
                { id: 15, title: 'Models', type: [] },
                { id: 16, title: 'Notifications', type: [] },
                { id: 17, title: 'Offcanvas', type: [] },
                { id: 18, title: 'Placeholders', type: [] },
                { id: 19, title: 'Pagination', type: [] },
                { id: 20, title: 'Popovers', type: [] },
                { id: 21, title: 'Progress', type: [] },
                { id: 22, title: 'Scrollspy', type: [] },
                { id: 23, title: 'Spinners', type: [] },
                { id: 24, title: 'Tabs', type: [] },
                { id: 25, title: 'Tooltips', type: [] },
                { id: 26, title: 'Typograpy', type: [] },
                { id: 26, title: 'Utilities', type: [] },
            ]
        },
        {
            id: 23, title: 'Widgets', subTitle: [
                { id: 0, title: 'Charts', type: [] },
                { id: 1, title: 'Mixed', type: [] },
                { id: 2, title: 'Social', type: [] },
                { id: 3, title: 'Statistics', type: [] },
                { id: 4, title: 'Weather', type: [] },
            ]
        },
        {
            id: 24, title: 'Charts', subTitle: [
                {
                    id: 0, title: 'Apex Charts', type:
                        [
                            { id: 0, typename: 'Area' },
                            { id: 1, typename: 'Bar' },
                            { id: 2, typename: 'Bubble' },
                            { id: 3, typename: 'Candlestick' },
                            { id: 4, typename: 'Column' },
                            { id: 5, typename: 'Heatmap' },
                            { id: 6, typename: 'Line' },
                            { id: 7, typename: 'Mixed' },
                            { id: 8, typename: 'Timeline' },
                            { id: 9, typename: 'Boxplot' },
                            { id: 10, typename: 'Treemap' },
                            { id: 11, typename: 'Pie' },
                            { id: 12, typename: 'Rader' },
                            { id: 13, typename: 'RadialBar' },
                            { id: 14, typename: 'Scatter' },
                            { id: 15, typename: 'Polar Area' },
                            { id: 16, typename: 'Sparklines' },
                            { id: 17, typename: 'Range' },
                            { id: 18, typename: 'Funnel' },
                            { id: 18, typename: 'Slope' },
                        ]
                },
                {
                    id: 1, title: 'Echarts', type: [
                        { id: 0, typename: 'Line' },
                        { id: 1, typename: 'Bar' },
                        { id: 2, typename: 'Pie' },
                        { id: 3, typename: 'Scatter' },
                        { id: 4, typename: 'GEO Map' },
                        { id: 5, typename: 'Gauge' },
                        { id: 6, typename: 'Candlestick' },
                        { id: 7, typename: 'Area' },
                        { id: 8, typename: 'Rader' },
                        { id: 9, typename: 'Heatmap' },
                        { id: 10, typename: 'Other' },
                    ]
                },
                {
                    id: 2, title: 'Chart Js', type: [
                        { id: 0, typename: 'Area' },
                        { id: 1, typename: 'Bar' },
                        { id: 2, typename: 'Line' },
                        { id: 3, typename: 'Other' },
                    ]
                },

            ]
        },
        {
            id: 25, title: 'Forms', subTitle: [
                { id: 0, title: 'Basic Elements', type: [] },
                { id: 1, title: 'Validation', type: [] },
                { id: 2, title: 'Wizard', type: [] },
                { id: 3, title: 'Select', type: [] },
                { id: 4, title: 'Pickers', type: [] },
                { id: 5, title: 'File Uploads', type: [] },
                { id: 6, title: 'Text Editors', type: [] },
                { id: 7, title: 'Range Slider', type: [] },
                { id: 8, title: 'Image Cropper', type: [] },
                { id: 9, title: 'Layouts', type: [] },
                { id: 10, title: 'Other Plugins', type: [] },

            ]
        },
        {
            id: 26, title: 'Tables', subTitle: [
                { id: 0, title: 'Static Tables', type: [] },
                { id: 1, title: 'Custom Tables', type: [] },
                {
                    id: 2, title: 'Data Tables', type: [
                        { id: 0, typename: 'Basic' },
                        { id: 1, typename: 'Export Data' },
                        { id: 2, typename: 'Select' },
                        { id: 3, typename: 'Ajax' },
                        { id: 4, typename: 'Javascript Source' },
                        { id: 5, typename: 'Data Rendering' },
                        { id: 6, typename: 'Scroll' },
                        { id: 7, typename: 'Fixed columns' },
                        { id: 8, typename: 'Fixed Header' },
                        { id: 9, typename: 'Show & Hide Column' },
                        { id: 10, typename: 'Child Rows' },
                        { id: 11, typename: 'Column Searching' },
                        { id: 12, typename: 'Range Search' },
                        { id: 13, typename: 'Add Rows' },
                        { id: 14, typename: 'Checkbox Select' },
                    ]
                },
            ]
        },
        {
            id: 27, title: 'Icons', subTitle: [
                { id: 0, title: 'Tabler', type: [] },
                { id: 1, title: 'Lucide', type: [] },
                { id: 2, title: 'Remix', type: [] },
                { id: 3, title: 'Salar Duotone', type: [] },
                { id: 4, title: 'Flags', type: [] },
                { id: 5, title: 'Lucide', type: [] },
            ]
        },
        {
            id: 28, title: 'Maps', subTitle: [
                { id: 0, title: 'Google Maps', type: [] },
                { id: 1, title: 'Vector Maps', type: [] },
                { id: 2, title: 'Leaflet Maps', type: [] },
            ]
        },
        ],
    },
    {
        id: 5,
        Title: 'MENU ITEMS',
        sub: [
            {
                id: 29, title: 'Menu Levels', subTitle: [
                    {
                        id: 0, title: 'Second Level', type:
                            [
                                { id: 0, typename: 'Item 2.1' },
                                { id: 1, typename: 'Item 2.2' },
                            ]
                    },
                    {
                        id: 0, title: 'Second Level', type:
                            [
                                { id: 0, typename: 'Item 2.1' },
                                { id: 1, typename: 'Item 2.2' },
                            ]
                    },
                ]
            },
            {
                id: 30, title: 'Disabled Menu', subTitle: []
            },
            {
                id: 31, title: 'Special Menu', subTitle: []
            },
        ],
    },
];

export const MainCardData = [
    { id: 0, title: 'GOOD DEV', no: '', arrow: false, arrowValue: '1.89', time: 'Since last month', image: '', icon: '' },
    { id: 1, title: 'ORDERS', no: '9574', arrow: false, arrowValue: '5.23', time: 'Since last month', image: '', icon: <ShoppingCart className="text-[#376aed] size-5" /> },
    { id: 2, title: 'REVENUE', no: '$75.21k', arrow: false, arrowValue: '1.89', time: 'Since last month', image: '', icon: <PiggyBank className="text-[#376aed] size-5" /> },
    { id: 3, title: 'GROWTH', no: '+25.04%', arrow: true, arrowValue: '4.87', time: 'Since last month', image: '', icon: <PiggyBank className="text-[#376aed] size-5" /> },
]

export const SalesReportData = [
    { id: 0, title: 'Revenue', value: '$70,23.30', icon: <ShoppingCart /> },
    { id: 1, title: 'Orders', value: '3,541', icon: <PiggyBank /> },
    { id: 2, title: 'Growth rate', value: '18.30%', icon: <ShoppingCart /> },
];

export const SellingProduct = [
    {
        id: 0,
        name: 'Modern Fabric Sofa Set',
        brand: 'Homeluxe',
        price: '$499.00',
        quantity: 34,
        total: '$16,966.00',
        stock: 'Low Stock',
        product: Img1
    },
    {
        id: 1,
        name: 'L-Shaped Sectional Sofa',
        brand: 'ComfortHub',
        price: '$899.00',
        quantity: 21,
        total: '$18,879.00',
        stock: 'In Stock',
        product: Img2
    },
    {
        id: 2,
        name: 'Velvet Recliner Chair',
        brand: 'SoftEase',
        price: '$379.00',
        quantity: 47,
        total: '$17,813.00',
        stock: 'In Stock',
        product: Img3
    },
    {
        id: 3,
        name: 'Classic Wooden Coffee Table',
        brand: 'OakCraft',
        price: '$259.00',
        quantity: 58,
        total: '$15,966.00',
        stock: 'Out of Stock',
        product: Img4
    },
    {
        id: 4,
        name: 'Minimalist TV Stand',
        brand: 'FurniPro',
        price: '$315.00',
        quantity: 64,
        total: '$20,160.00',
        stock: 'In Stock',
        product: Img5
    },
    {
        id: 5,
        name: 'Leather Lounge Chair',
        brand: 'UrbanStyle',
        price: '$499.00',
        quantity: 34,
        total: '$16,966.00',
        stock: 'Low Stock',
        product: Img6
    },
    {
        id: 6,
        name: 'Glass Center Table',
        brand: 'CrystalCasa',
        price: '$289.00',
        quantity: 52,
        total: '$15,966.00',
        stock: 'In Stock',
        product: Img7
    },
    {
        id: 7,
        name: 'Wooden Bookshelf Unit',
        brand: 'TimberWorks',
        price: '$349.00',
        quantity: 28,
        total: '$9,772.00',
        stock: 'Low Stock',
        product: Img8
    },
    {
        id: 8,
        name: 'Luxary King Bed Frame',
        brand: 'DreamRest',
        price: '$1099.00',
        quantity: 15,
        total: '$16,486.00',
        stock: 'Out Stock',
        product: Img1
    },
    {
        id: 9,
        name: 'Round Dining Table Set',
        brand: 'CasaDine',
        price: '$725.00',
        quantity: 25,
        total: '$18,125.00',
        stock: 'In Stock',
        product: Img2
    },
]


export const RecentOrderData = [
    {
        id: 1014,
        customerName: 'Charlotte Green',
        customerEmail: 'charlotte@example.com',
        date: '08 Nov 2025',
        amount: '138.00',
        payment: 'PayPal',
        status: 'Pending'
    },
    {
        id: 1015,
        customerName: 'Oliver Brown',
        customerEmail: 'olivere@example.com',
        date: '08 Nov 2025',
        amount: '720.00',
        payment: 'UPI',
        status: 'Completed'
    },
    {
        id: 1016,
        customerName: 'Isabella Rose',
        customerEmail: 'isabella@example.com',
        date: '09 Nov 2025',
        amount: '255.00',
        payment: 'Credit Card',
        status: 'Failed'
    },
    {
        id: 1017,
        customerName: 'Liam Parker',
        customerEmail: 'liam@example.com',
        date: '09 Nov 2025',
        amount: '138.00',
        payment: 'Net Banking',
        status: 'Completed'
    },
    {
        id: 1018,
        customerName: 'Ava Mitchell',
        customerEmail: 'ava@example.com',
        date: '10 Nov 2025',
        amount: '138.00',
        payment: 'Cash',
        status: 'Pending'
    },
    {
        id: 1019,
        customerName: 'Chris Evans',
        customerEmail: 'chris@example.com',
        date: '10 Nov 2025',
        amount: '568.00',
        payment: 'Credit Card',
        status: 'Completed'
    },
    {
        id: 1020,
        customerName: 'Sophia Tuner',
        customerEmail: 'sophia@example.com',
        date: '11 Nov 2025',
        amount: '125.00',
        payment: 'Debit Card',
        status: 'Completed'
    },
    {
        id: 1021,
        customerName: 'Michel Harris',
        customerEmail: 'michal@example.com',
        date: '11 Nov 2025',
        amount: '329.00',
        payment: 'PayPal',
        status: 'Completed'
    },
    {
        id: 1022,
        customerName: 'Emma Wilson',
        customerEmail: 'emma@example.com',
        date: '12 Nov 2025',
        amount: '179.00',
        payment: 'UPI',
        status: 'Pending'
    },
    {
        id: 1023,
        customerName: 'John Carter',
        customerEmail: 'john@example.com',
        date: '12 Nov 2025',
        amount: '249.00',
        payment: 'Credit Card',
        status: 'Completed'
    },
];

export const RecentOrderLocData = [
    { id: 0, state: 'United States', price: '$48.6k' },
    { id: 1, state: 'Canada', price: '$12.4k' },
    { id: 2, state: 'United Kingdom', price: '$22.1k' },
];

export const RecentActivityData = [
    {
        id: 0,
        title: 'New Order synced from Storefront',
        subtitle: '1,250 new customer orders were successfully imported from the online store.',
        by: 'Oliva Green',
        icon: <CloudDownload className="size-5 text-white " />
    },
    {
        id: 1,
        title: 'Payment Gateway Integration Updated',
        subtitle: 'Stripe API upgraded to support faster settlements and improved security tokens.',
        by: 'James Parker',
        icon: <CloudDownload className="size-5 text-white" />
    },
    {
        id: 2,
        title: 'Inventory Levels Auto-Synced',
        subtitle: 'All product quantities were updated based on the latest warehouse data.',
        by: 'Sophia Lee',
        icon: <CloudDownload className="size-5 text-white" />
    },
    {
        id: 3,
        title: 'New Vendor Accounts Approved',
        subtitle: 'Five new seller accounts were verified and added to the marketplace.',
        by: 'Liam Johnson',
        icon: <CloudDownload className="size-5 text-white" />
    },
    {
        id: 4,
        title: 'Refunded Requests Reviewed',
        subtitle: '27 refund claims were processed successfully with zero pending disputes.',
        by: 'Ethan Miller',
        icon: <CloudDownload className="size-5 text-white" />
    },
    {
        id: 5,
        title: 'Summer Campaign Launched',
        subtitle: 'The Summer Deals 2025 campaign is now live across all marketing channels.',
        by: 'Ava Mitchell',
        icon: <CloudDownload className="size-5 text-white" />
    },
]

export const TotalVistorData = [
    { id: 0, title: 'Total Visitors', completed: '824,300', target: '1,000,000', progress: '82%' },
    { id: 1, title: 'Mobile Traffic', completed: '41,350', target: '60,000', progress: '69%' },
    { id: 2, title: 'Desktop Visitors', completed: '18,300', target: '30,000', progress: '61%' },
];

export const MarketingData = [
    { id: 0, title: 'Email Marketing', no: '+34,920', percentage: '27.41%', color: 'bg-[#9b48c6]', value: 50 },
    { id: 1, title: 'Social Marketing', no: '+58,775', percentage: '46.13%', color: 'bg-[#32a7e2]', value: 80 },
    { id: 2, title: 'Direct', no: '+33,645', percentage: '26.45%', color: 'bg-[#22b07d]', value: 40 },
]

export const GeographyData = [
    { id: 0, title: 'United Status', value: '67.5k', percentage: '72.15%', color: 'bg-[#9b48c6]', icon: Img27 },
    { id: 1, title: 'India', value: '7.92k', percentage: '28.05%', color: 'bg-[#32a7e2]', icon: Img28 },
    { id: 2, title: 'Brazil', value: '89.05k', percentage: '62.16%', color: 'bg-[#22b07d]', icon: Img29 },
    { id: 3, title: 'Canada', value: '5.3k', percentage: '19.34%', color: 'bg-[#9b48c6]', icon: Img30 },
]

export const sessionOverviewData = [
    {
        id: 0, title: 'users', value: '39.03k', arrow: true,
        arrowvalue: '3.02%'
    },
    {
        id: 1, title: 'Sessions', value: '42.15k', arrow: false,
        arrowvalue: '4.78%'
    },
    {
        id: 2, title: 'Bounce Rate', value: '21.20%', arrow: false,
        arrowvalue: '31.02%'
    },
    {
        id: 3, title: 'Session Duration', value: '3m 12s', arrow: true,
        arrowvalue: '7.92%'
    },
]


export const DashboardAnalytics = [
    {
        id: 0,
        title: '/dashboard-analytics',
        views: 25,
        brate: '87.5%'
    },
    {
        id: 1,
        title: '/dashboard-crm',
        views: 15,
        brate: '21.48%'
    },
    {
        id: 2,
        title: '/ubold/dashboard',
        views: 10,
        brate: '63.59%'
    },
]


export const TrafficSourceData = [
    {
        id: 0,
        social: Img9,
        name: 'Google',
        value: '87.7k',
        color: 'bg-[#ff8700]/40',
        colorWidth: 60,
        lightcolor: 'bg-[#ff87001a]',
        lightWidth: 33
    },
    {
        id: 1,
        social: Img10,
        name: 'Instagram',
        value: '42.9k',
        color: 'bg-[#e76c5d]/40',
        colorWidth: 25,
        lightcolor: 'bg-[#e76c5d1a]',
        lightWidth: 75,
    },
    {
        id: 2,
        social: Img11,
        name: 'LinkedIn',
        value: '58.5k',
        color: 'bg-[#32a7e2]/40',
        colorWidth: 35,
        lightcolor: 'bg-[#32a7e233]',
        lightWidth: 65
    },
    {
        id: 3,
        social: Img12,
        name: 'Dribbble',
        value: '2.85k',
        color: 'bg-[#9b48c6]/40',
        colorWidth: 15,
        lightcolor: 'bg-[#9b48c633]',
        lightWidth: 85
    },
    {
        id: 4,
        social: Img13,
        name: 'Messenger',
        value: '9.08k',
        color: 'bg-[#376aed]/40',
        colorWidth: 15,
        lightcolor: 'bg-[#376aed1a]',
        lightWidth: 80
    },
    {
        id: 5,
        social: Img14,
        name: 'Meta',
        value: '77.7k',
        color: 'bg-[#22b07d]/40',
        colorWidth: 55,
        lightcolor: 'bg-[#22b07d1a]',
        lightWidth: 45
    },
    {
        id: 6,
        social: Img15,
        name: 'Telegram',
        value: '31.5k',
        color: 'bg-[#313a46]/40',
        colorWidth: 45,
        lightcolor: 'bg-[#313a461a]',
        lightWidth: 55
    },
    {
        id: 7,
        social: Img16,
        name: 'Twitter',
        value: '22.6k',
        color: 'bg-[#313a46]/40',
        colorWidth: 25,
        lightcolor: 'bg-[#313a461a]',
        lightWidth: 75,
    },
    {
        id: 8,
        social: Img17,
        name: 'WhatsApp',
        value: '3.1k',
        color: 'bg-[#e76c5d]/40',
        colorWidth: 10,
        lightcolor: 'bg-[#e76c5d1a]',
        lightWidth: 90
    },
    {
        id: 9,
        social: Img18,
        name: 'Snapchat',
        value: '5.8k',
        color: 'bg-[#ff8700]/40',
        colorWidth: 5,
        lightcolor: 'bg-[#ff87001a]',
        lightWidth: 95
    },

]

export const SessionBrowserData = [
    { id: 0, browser: Img19, percentage: '62.5%', arrow: false, value: '5.06%' },
    { id: 1, browser: Img20, percentage: '12.3%', arrow: false, value: '1.5%' },
    { id: 2, browser: Img21, percentage: '9.86%', arrow: true, value: '1.03%' },
    { id: 3, browser: Img22, percentage: '3.15%', arrow: false, value: '0.3%' },
    { id: 4, browser: Img23, percentage: '3.05%', arrow: true, value: '1.58%' },
    { id: 5, browser: Img24, percentage: '2.8%', arrow: false, value: '0.01%' },
    { id: 6, browser: Img25, percentage: '4.25%', arrow: true, value: '0.75%' },
    { id: 7, browser: Img26, percentage: '6.38%', arrow: false, value: '3.5%' },
];

export const AnalysticsOverData = [
    {
        id: 0,
        page: '/dashboard',
        source: 'Direct',
        views: '3,980',
        timeonpage: '02m:12s',
        rate: '19.5%',
        conversion: '4.3%'
    },
    {
        id: 1,
        page: '/pricing',
        source: 'Google',
        views: '1,742',
        timeonpage: '01m:48s',
        rate: '22.1%',
        conversion: '6.7%'
    },
    {
        id: 2,
        page: '/features',
        source: 'LinkedIn',
        views: '2,310',
        timeonpage: '02m:12s',
        rate: '17.8%',
        conversion: '5.4%'
    },
    {
        id: 3,
        page: '/blog/how-to-boost-sales',
        source: 'Twitter',
        views: '1,128',
        timeonpage: '03m:14s',
        rate: '14.9%',
        conversion: '2.2%'
    },
    {
        id: 4,
        page: '/dashboard',
        source: 'Direct',
        views: '2,540',
        timeonpage: '04m:12s',
        rate: '11.2%',
        conversion: '7.9%'
    },
    {
        id: 5,
        page: '/signup',
        source: 'Newslletter',
        views: '3,780',
        timeonpage: '02m:29s',
        rate: '28.5%',
        conversion: '9.1%'
    },
    {
        id: 6,
        page: '/account/settings',
        source: 'instagram',
        views: '1,690',
        timeonpage: '01m:36s',
        rate: '16.3%',
        conversion: '3.9%'
    },
    {
        id: 7,
        page: '/reports/weekly-performance',
        source: 'Direct',
        views: '2,245',
        timeonpage: '02m:08s',
        rate: '17.2%',
        conversion: '4.1%'
    },
    {
        id: 8,
        page: '/help/faq',
        source: 'Google',
        views: '3,025',
        timeonpage: '01m:23s',
        rate: '23.9%',
        conversion: '2.8%'
    },
    {
        id: 9,
        page: '/products',
        source: 'Instagram',
        views: '4,680',
        timeonpage: '02m:51s',
        rate: '18.4%',
        conversion: '6.3%'
    },
    {
        id: 10,
        page: '/downloads',
        source: 'Referral',
        views: '1,395',
        timeonpage: '03m:23s',
        rate: '13.6%',
        conversion: '7.4%'
    },
    {
        id: 11,
        page: '/contact',
        source: 'Facebook',
        views: '2,920',
        timeonpage: '01m:41s',
        rate: '21.44%',
        conversion: '3.6%'
    },
]

export const ThemeDarkData = [
    {
        id: 0, title: 'Light', icon: <Sun className="size-4" />,
    },
    {
        id: 1, title: 'Dark', icon: <Moon className="size-4" />
    },
    {
        id: 2, title: 'System', icon: <SunMoon className="size-4" />
    }
];

export const NotificationData = [
    { id: 0, user: 'Emily Johnson', comment: 'Commented on a task in', title: 'Design print', min: '12 mintues ago', userImg: Img31 },
    { id: 1, user: 'Michael Leo', comment: 'Uploaded files to', title: 'Marketing Assets', min: '25 mintues ago', userImg: Img31 },
    { id: 2, user: 'Server #3', comment: 'CPU usage exceeded 90%', title: '', min: 'Just now', userImg: Img31 },
    { id: 3, user: 'Sophia Ray', comment: 'Flagged an issue in', title: 'Bug Tracker', min: '40 mintues ago', userImg: Img31 },
    { id: 4, user: 'David Kim', comment: 'Scheduled a meeting for', title: 'UX Review', min: '1 hour ago', userImg: Img31 },
    { id: 5, user: 'Isabella White', comment: 'updated the document in', title: 'Product Specs', min: '2 hours ago', userImg: Img31 },
    { id: 6, user: 'Production Server', comment: 'deploymet completed successfully', title: '', min: '30 mintues ago', userImg: Img31 },
]

export const ThemeData = [
    {
        id: 0,
        title: 'Select Theme',
        select: [
            {
                val: 0,
                theme: Img32,
                themeName: 'Default'
            },
            {
                val: 1,
                theme: Img33,
                themeName: 'Minimal'
            },
            {
                val: 2,
                theme: Img34,
                themeName: 'Modern'
            },
            {
                val: 3,
                theme: Img35,
                themeName: 'Material'
            },
            {
                val: 4,
                theme: Img36,
                themeName: 'SaaS'
            },
            {
                val: 5,
                theme: Img37,
                themeName: 'Flat'
            },
            {
                val: 6,
                theme: Img38,
                themeName: 'Galaxy'
            },
            {
                val: 7,
                theme: Img39,
                themeName: 'Luxe'
            },

            {
                val: 8,
                theme: Img40,
                themeName: 'Retro'
            },
            {
                val: 9,
                theme: Img41,
                themeName: 'Neon'
            },
            {
                val: 10,
                theme: Img42,
                themeName: 'Pixel'
            },
            {
                val: 11,
                theme: Img43,
                themeName: 'Soft'
            },
            {
                val: 12,
                theme: Img44,
                themeName: 'Mono'
            },
            {
                val: 13,
                theme: Img45,
                themeName: 'Prism'
            },
            {
                val: 14,
                theme: Img46,
                themeName: 'Nova'
            },
            {
                val: 15,
                theme: Img47,
                themeName: 'Zen'
            },
            {
                val: 16,
                theme: Img48,
                themeName: 'Elegant'
            },
            {
                val: 17,
                theme: Img49,
                themeName: 'Vivid'
            },
            {
                val: 18,
                theme: Img50,
                themeName: 'Aurora'
            },
            {
                val: 19,
                theme: Img51,
                themeName: 'Crystal'
            },
            {
                val: 20,
                theme: Img52,
                themeName: 'Matrix'
            },
            {
                val: 21,
                theme: Img53,
                themeName: 'Orbit'
            },
            {
                val: 22,
                theme: Img54,
                themeName: 'Neo'
            },
            {
                val: 23,
                theme: Img55,
                themeName: 'Silver'
            },
            {
                val: 24,
                theme: Img56,
                themeName: 'Xenon'
            },

        ]
    }
];

export const ColorSchemeData = [
    {
        id: 0,
        title: 'Color Scheme',
        select: [
            {
                val: 0,
                theme: Img56,
                themeName: 'Light'
            },
            {
                val: 1,
                theme: Img57,
                themeName: 'Dark'
            },
            {
                val: 2,
                theme: Img58,
                themeName: 'System'
            },
        ]
    }
];

export const TopBarThemeData = [
    {
        id: 0,
        title: 'Topbar Color',
        select: [
            {
                val: 0,
                theme: Img59,
                themeName: 'Light'
            },
            {
                val: 1,
                theme: Img60,
                themeName: 'Dark'
            },
            {
                val: 2,
                theme: Img61,
                themeName: 'Gray'
            },
            {
                val: 3,
                theme: Img62,
                themeName: 'Gradient'
            },
        ]
    }
]

export const SideNavThemeData = [
    {
        id: 0,
        title: 'Sidebar Color',
        select: [
            {
                val: 0,
                theme: Img63,
                themeName: 'Light'
            },
            {
                val: 1,
                theme: Img64,
                themeName: 'Dark'
            },
            {
                val: 2,
                theme: Img65,
                themeName: 'Gray'
            },
            {
                val: 3,
                theme: Img66,
                themeName: 'Gradient'
            }, {
                val: 4,
                theme: Img67,
                themeName: 'Image'
            },
        ]
    },
]

export const SidenavSizeData = [
    {
        id: 0,
        title: 'Sidebar Size',
        select: [
            {
                val: 0,
                theme: Img68,
                themeName: 'Default'
            },
            {
                val: 1,
                theme: Img69,
                themeName: 'Compact'
            },
            {
                val: 2,
                theme: Img70,
                themeName: 'Condensed'
            },
            {
                val: 3,
                theme: Img71,
                themeName: 'On Hover'
            }, {
                val: 4,
                theme: Img72,
                themeName: 'On Hover - Show'
            },
            {
                val: 5,
                theme: Img73,
                themeName: 'Offcanvas'
            },
        ]
    },
]

export const LayoutWidthData = [
    {
        id: 0,
        title: 'Layout Width',
        select: [
            {
                val: 0,
                theme: Img74,
                themeName: 'Fluid'
            },
            {
                val: 1,
                theme: Img75,
                themeName: 'Boxed'
            },
        ]
    },
];

export const LayoutDirectionData = [
    {
        id: 0,
        title: 'Layout Direction',
        select: [
            {
                val: 0,
                theme: Img76,
                themeName: 'LTR'
            },
            {
                val: 1,
                theme: Img60,
                themeName: 'RTL'
            },
        ]
    },
]

export const LanguageData = [
    {
        id: 0,
        icon: Img77,
        name: 'English'
    },
    {
        id: 1,
        icon: Img78,
        name: 'Deutsch'
    },
    {
        id: 2,
        icon: Img79,
        name: 'Italiano'
    },
    {
        id: 3,
        icon: Img80,
        name: 'Español'
    },
    {
        id: 4,
        icon: Img81,
        name: 'Русский'
    },
    {
        id: 5,
        icon: Img82,
        name: 'हिन्दी'
    },
    {
        id: 6,
        icon: Img83,
        name: 'عربي'
    },
];

export const ColorClasses = {
    Default: 'bg-[#1e1f27]',
    Minimal: 'bg-[#f1f1f5]',
    Modern: 'bg-[#222b40]',
    Material: 'bg-[#eee6f1]',
    SaaS: 'bg-[#1b2e4a]',
    Flat: 'bg-[#fff]',
    Galaxy: 'bg-[#1c1f2e]',
    Luxe: 'bg-[#fff]',
    Retro: 'bg-[#2c2c2c]',
    Neon: 'bg-[#fff]',
    Pixel: 'bg-[#095f59]',
    Soft: 'bg-gradient-to-r from-[#3d4888] to-[#52588e]',
    Mono: 'bg-[#fff]',
    Prism: 'bg-[rgba(255,255,255,0.1)]',
    Nova: 'bg-[#14191e]',
    Zen: 'bg-[#354152]',
    Elegant: 'bg-[#1f1e30]',
    Vivid: 'bg-[#383131]',
    Aurora: 'bg-[#2a132d]',
    Crystal: 'bg-[#373e46]',
    Matrix: 'bg-[#262f3c]',
    Orbit: 'bg-[#2b3845]',
    Neo: 'bg-[#f6f7fb]',
    Sliver: 'bg-[#fff]',
    Xenon: 'bg-gradient-to-r from-[#2d3c59] to-[#1d546d]'
};

export const BodyBgColorClasses = {
    Default: 'bg-[#f6f7fb]',
    Minimal: 'bg-[#f1f1f5]',
    Modern: 'bg-[#f6f7fb]',
    Material: 'bg-[#fefbff]',
    SaaS: 'bg-[#f2f6fb]',
    Flat: 'bg-[#f6f8fa]',
    Galaxy: "bg-[linear-gradient(to_bottom_right,rgba(16,16,30,0.85),#0a142b),url('/assets/galaxy.jpg')] bg-cover bg-center bg-no-repeat",//bg-[#17181e]
    Luxe: 'bg-[#f9f5f5]',
    Retro: 'bg-[#f8f7f1]',
    Neon: 'bg-[#f6f6f6]',
    Pixel: 'bg-[#f3f2ee]',
    Soft: 'bg-[#f1f2f7]',
    Mono: 'bg-[#f2f7ff]',
    Prism: 'bg-[linear-gradient(30deg,_#f3f5ff_0%,_#f7edff_35%,_#f3faff_55%,_#f6dfe8_75%,_#fbf7ff_100%)]',
    Nova: 'bg-[#f5f4f4]',
    Zen: 'bg-[#354152]',
    Elegant: 'bg-[#f7f7f5]',
    Vivid: 'bg-[#fffaf4]',
    Aurora: 'bg-[#ecf2f7]',
    Crystal: 'bg-[#fcfdff]',
    Matrix: 'bg-[#262f3c]',
    Orbit: 'bg-[#f3f6f9]',
    Neo: 'bg-[#fff]',
    Sliver: 'bg-[#eef2f5]',
    Xenon: 'bg-[#f4f6f9]'
};

export const SettingsBgClasses = {
    Default: 'bg-[#236dc9]',
    Minimal: 'bg-[#4557a3]',
    Modern: 'bg-[#6c845c]',
    Material: 'bg-[#6750a4]',
    SaaS: 'bg-[#0a7fff]',
    Flat: 'bg-[#3b6cff]',
    Galaxy: 'bg-[#6c7cff]',
    Luxe: 'bg-[#e9635a]',
    Retro: 'bg-[#4b6cb7]',
    Neon: 'bg-[#d65db1]',
    Pixel: 'bg-[#095f59]',
    Soft: 'bg-[#8196e0]',
    Mono: 'bg-[#395d94]',
    Prism: 'bg-[#376aed]',
    Nova: 'bg-[#3551b5]',
    Zen: 'bg-[#8bb7a2]',
    Elegant: 'bg-[#f2c175]',
    Vivid: 'bg-[#37718e]',
    Aurora: 'bg-[#67406c]',
    Crystal: 'bg-[#2c5784]',
    Matrix: 'bg-[#276ff0]',
    Orbit: 'bg-[#39379e]',
    Neo: 'bg-[#477fb3]',
    Sliver: 'bg-[#4f66c3]',
    Xenon: 'bg-[#2d3c59]'
};


export const LandingCardClasses = {
    Default: 'bg-[#fff] rounded-[10px] shadow-[0_1px_4px_0_rgba(130,143,163,0.15)] border border-[#e7e9eb]',
    Minimal: 'bg-[#fff]  rounded-[10px] border border-[#e7e9eb] shadow-[0_1px_4px_0px_rgba(130,143,163,0.15)]',
    Modern: 'bg-[#fff] border border-[#edf2f9] rounded-[6px] shadow-[0_1px_2px_rgba(57,62,80,0.07)]',
    Material: 'bg-[#f8f2fa] rounded-[8px] shadow-[1px_0.1rem_0.5rem_0_rgba(48,45,49,0.02)]',
    SaaS: 'bg-[#fff] rounded-[3px] border-[#edf2f9] border shadow-[0_0.5rem_1rem_rgba(18,363,8,0.01)]',
    Flat: 'bg-[#fff]  rounded-[8px]  border border-[#eef1f5] shadow-[0_1px_3px_0px_rgba(130,143,160,0.09)]',
    Galaxy: 'bg-[rgba(229,243,225,0.1)] border border-dashed border-[rgba(249,223,255,0.09)] rounded-[6px] shadow-[2px_8px_16px_rgba(57,62,80,0.07)]',
    Luxe: 'bg-[#fff] rounded-[6px] border border-[#edf2f9]  shadow-[0_9px_4px_rgba(34,7,31,0.05)]',
    Retro: 'bg-[#f8f7f1] rounded-[6px] border border-[#e3e3e1] shadow-[0_9px_4px_rgba(34,7,31,0.05)]',
    Neon: 'bg-[#fff] rounded-[6px] border border-[#edf2f9] shadow-[0_1px_2px_rgba(57,62,80,0.02)]',
    Pixel: 'bg-[#fff] rounded-[10px] border border-[#edf2f9]  shadow-[0_4px_9px_rgba(34,7,31,0.05)]',
    Soft: 'bg-[#fff]  shadow-[0_2px_4px_rgba(56,65,74,0.02)] rounded-[6px] border border-[#e1e7ef] ',
    Mono: 'border border-[#dee9f9]  rounded-[11px] shadow-[1px_0.1rem_0.5rem_0_rgba(148,172,209,0.2)] !bg-gradient-to-r !from-[rgba(57,93,148,0.05)] !to-[rgba(44,138,40,0)]',
    Prism: 'bg-[#fff] border border-white rounded-[6px]',
    Nova: 'bg-[#fff] rounded-[3px]  border border-[#e1e7ef] shadow-[0_1px_2px_rgba(60,64,67,0.02)]',
    Zen: 'bg-[#fff] rounded-[15px] border border-[#edf2f9]',
    Elegant: 'bg-[#fff] border border-[#e1e7ef] rounded-[8px]',
    Vivid: 'bg-[#fbf7f3] border rounded-[8px] border-dashed border-[#e7e3ed]',
    Aurora: 'bg-[#fff] border-[#edf2f9] border rounded-[6px]',
    Crystal: 'bg-[#fff] border border-[#eaeef3] rounded-[6px]',
    Matrix: 'bg-[#fff] border border-[#eaeef3] shadow-[0_2px_5px_rgba(57,62,80,0.02)] rounded-[6px]',
    Orbit: 'bg-[#fff] border border-[#e1e7ef] shadow-[0_3px_4px_rgba(0,0,0,0.03)] rounded-[6px]',
    Neo: 'bg-[#fff] border border-dashed border-[#e2e7ec] rounded-[6px]',
    Sliver: 'bg-[#fff] rounded-[6px] shadow-[0_2px_5px_rgba(57,62,80,0.05)] border border-[#e5eaf1]',
    Xenon: 'bg-[#fff] rounded-[6px] border-[#edf9f2] border'
}

export const TopNavClasses = {
    Default: 'py-2.5 border bg-white border-[#e7e9eb] shadow-[0_1px_4px_0_rgba(130,143,165,0.15)] ',
    Minimal: '',
    Modern: 'bg-white shadow-[0_1px_2px_rgba(57,62,80,0.15)]',
    Material: '',
    SaaS: 'mt-5 mx-5 rounded-[10px] bg-white',
    Flat: 'shadow-[0_1px_4px_0_rgba(130,143,165,0.15)] bg-white',
    Galaxy: 'bg-[rgba(229,243,225,0.1)] shadow-[2px_8px_16px_rgba(57,62,80,0.07)]',
    Luxe: 'bg-[#22071f]',
    Retro: 'bg-transparent border-b border-[#e3e3e1]',
    Neon: 'shadow-[0_1px_2px_rgba(57,62,80,0.2)]',
    Pixel: '',
    Soft: 'border-b border-[#e1e7ef]',
    Mono: 'bg-[#395d94]',
    Prism: 'rounded-[10px] bg-[rgba(255,255,255,0.5)] mx-5 mt-2 backdrop-blur-[15px] backdrop-saturate-[200%] border border-white',
    Nova: 'shadow-[0_1px_2px_0_rgba(60,64,67,0.2)]',
    Zen: '',
    Elegant: 'bg-white',
    Vivid: 'bg-[#f5f1ee] border-b border-[#e7e3ed]',
    Aurora: 'bg-white',
    Crystal: 'border-b border border-[#e5eaf1] bg-white',
    Matrix: 'bg-white border border-b border-[#eaeef3]',
    Orbit: 'shadow-[0_3px_4px_0_rgba(0,0,0,0.05)]',
    Neo: 'border border-b border-[#e2e7ec]',
    Sliver: 'bg-[#3d4552]',
    Xenon: 'shadow-[0_1px_2px_rgba(57,62,80,0.15)]'
};

export const SideBarLogoData = {
    Default: '/assets/logo-1.png',
    Minimal: '/assets/logo.png',
    Modern: '/assets/logo-1.png',
    Material: '/assets/logo.png',
    SaaS: '/assets/logo-1.png',
    Flat: '/assets/logo.png',
    Galaxy: '/assets/logo-1.png',
    Luxe: '/assets/logo.png',
    Retro: '/assets/logo-1.png',
    Neon: '/assets/logo.png',
    Pixel: '/assets/logo-1.png',
    Soft: '/assets/logo-1.png',
    Mono: '/assets/logo-1.png',
    Prism: '/assets/logo.png',
    Nova: '/assets/logo-1.png',
    Zen: '/assets/logo-1.png',
    Elegant: '/assets/logo-1.png',
    Vivid: '/assets/logo-1.png',
    Aurora: '/assets/logo-1.png',
    Crystal: '/assets/logo-1.png',
    Matrix: '/assets/logo-1.png',
    Orbit: '/assets/logo-1.png',
    Neo: '/assets/logo.png',
    Sliver: '/assets/logo-1.png',
    Xenon: '/assets/logo-1.png'
}

export const BodyFontStyle = {
    Default: 'font-nunito',
    Minimal: 'font-hanken',
    Modern: 'font-jost',
    Material: 'font-Google',
    SaaS: 'font-pop',
    Flat: 'font-ibm',
    Galaxy: 'font-play',
    Luxe: 'font-tiktok',
    Retro: 'font-alan',
    Neon: 'font-outfit',
    Pixel: 'font-varela',
    Soft: 'font-opensans',
    Mono: 'font-mont',
    Prism: 'font-mono',
    Nova: 'font-robo',
    Zen: 'font-robocon',
    Elegant: 'font-host',
    Vivid: 'font-Google',
    Aurora: 'font-host',
    Crystal: 'font-cabin',
    Matrix: 'font-nunito',
    Orbit: 'font-supreme',
    Neo: 'font-inter',
    Sliver: 'font-public',
    Xenon: 'font-Ibmmono'
};

export const TopSearchStyle = {
    Default: 'border border-[#e7e9eb] text-[#6c757d] bg-transaparent',
    Minimal: 'bg-[#f7f8fd] border border-[#e7e9eb] text-[#6c757d]',
    Modern: 'border border-[#e7e9eb] text-[#6c757d] bg-transaparent',
    Material: 'border border-[#dbd5dd] text-[#6c757d] bg-transaparent',
    SaaS: 'border border-[#edf2f9] text-[#6c757d] bg-transaparent',
    Flat: 'border border-[#eef1f5] text-[#6c757d] bg-transaparent',
    Galaxy: 'border border-[rgba(229,243,255,0.09)] text-[#adb5bf] bg-[rgba(229,243,255,0.1)]',
    Luxe: 'border border-[#e7e9eb] text-[#bbb0b9] bg-[#393035]',
    Retro: 'border border-[#e7e9eb] text-[#6c757d] bg-transparent',
    Neon: 'border border-[#e7e9eb] text-[#6c757d] bg-transparent',
    Pixel: 'border border-[#e7e9eb] text-[#6c757d] bg-[#e9e8e3]',
    Soft: 'border border-[#e7e9eb] text-[#6c757d] bg-transparent',
    Mono: 'border border-[#d5dfef] text-[#bcc8dd] bg-transparent',
    Prism: 'border border-[#e7e9eb] text-[#6c757d] bg-transparent',
    Nova: 'border border-[#e7e9eb] text-[#6c757d] bg-transparent shadow-[0_1px_3px_0_rgba(60,64,67,0.2)]',
    Zen: 'border border-[#e7e9eb] text-[#6c757d] bg-[#e4e6ed]',
    Elegant: 'border border-[#e7e9eb] text-[#909ba5] bg-transparent',
    Vivid: 'border border-[#e7e3ed] text-[#6c757d] bg-[#edeae7]',
    Aurora: 'border border-[#e7e9eb] text-[#6c757d] bg-[#f0f7f5]',
    Crystal: 'border border-[#e5efa1] text-[#6c757d] bg-transparent',
    Matrix: 'border border-[#eaeef3] text-[#6c757d] bg-[#f1f4f9]',
    Orbit: 'border border-[#e7e9eb] text-[#6c757d] bg-[#f3f6f9]',
    Neo: 'border border-[#e7e9eb] text-[#909ba5] bg-transparent',
    Sliver: 'border border-[#e7e9eb] text-[#adb5bf] bg-[#444d5b]',
    Xenon: 'border border-[#e7e9eb] text-[#6c757d] bg-transparent'
}

export const TopTextStyle = {
    Default: 'text-[#6c757d]',
    Minimal: 'text-[#6c757d]',
    Modern: 'text-[#6c757d]',
    Material: 'text-[#6c757d]',
    SaaS: 'text-[#6c757d]',
    Flat: 'text-[#6c757d]',
    Galaxy: 'text-[#aab8c5]',
    Luxe: 'text-[#bbb0b9]',
    Retro: 'text-[#6c757d]',
    Neon: 'text-[#6c757d]',
    Pixel: 'text-[#6c757d]',
    Soft: 'text-[#6c757d]',
    Mono: 'text-[#bcc8dd]',
    Prism: 'text-[#6c757d]',
    Zen: 'text-[#6c757d]',
    Elegant: 'text-[#909ba5]',
    Vivid: 'text-[#6c757d]',
    Aurora: 'text-[#6c757d]',
    Crystal: 'text-[#6c757d]',
    Matrix: 'text-[#6c757d]',
    Orbit: 'text-[#6c757d]',
    Neo: 'text-[#909ba5]',
    Sliver: 'text-[#adb5bf]',
    Xenon: 'text-[#6c757d]'
}



