
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/register"
  },
  {
    "renderMode": 2,
    "redirectTo": "/dashboard/users",
    "route": "/dashboard"
  },
  {
    "renderMode": 2,
    "route": "/dashboard/users"
  },
  {
    "renderMode": 2,
    "route": "/dashboard/reports"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 487, hash: 'e33c84a4e4cb36a66d174765384b1e7743cb4a4bf1859534cbfec6442e6dbc55', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1000, hash: 'ffaab1c3605d5f68d04f81ac2f3661cd0190826a998ea07c9c8b4e9f213382d1', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 3783, hash: '64304836757396b0c0667b48a21533354972a6827335de38e1069c576529c6be', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'register/index.html': {size: 3640, hash: '5926a358e4337c41004d2655b364b9ce5975414d09ef1cfae5ad94eb178bdd23', text: () => import('./assets-chunks/register_index_html.mjs').then(m => m.default)},
    'dashboard/reports/index.html': {size: 4292, hash: '0298fd2f3c6aa1b139ef00b1680ed2cb515c5feae77c8e56af4deae6036e8ce2', text: () => import('./assets-chunks/dashboard_reports_index_html.mjs').then(m => m.default)},
    'dashboard/users/index.html': {size: 4589, hash: 'a96031e2aebbe2ef1fc6478521aea2e0a375f3029ccef47d796b46a0d778e2f6', text: () => import('./assets-chunks/dashboard_users_index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
