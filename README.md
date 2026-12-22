<p align="center">
  <a href="https://afosto.com"><img src="https://content.afosto.io/5719193282412544/brand/AFO-Logo-compleet-kleur-RGBat4x.png?w=268" alt="Afosto" /></a>
</p>

<h1 align="center">Afosto Storefront Client</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/@afosto/storefront"><img src="https://img.shields.io/npm/v/@afosto/storefront.svg" alt="npm version"></a>
  <a href="https://github.com/afosto/storefront/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-informational" alt="License"></a>
</p>

<p align="center">This library provides a JS client which communicates with the <a href="https://afosto.app/graphql">Afosto GraphQL storefront</a>.

## Installation

### PNPM / NPM / Yarn

Install with PNPM

```sh
pnpm add @afosto/storefront
```

Install with NPM

```sh
npm install @afosto/storefront
```

Install with Yarn

```sh
yarn add @afosto/storefront
```

The package is ESM only and needs Node 22 or later on the server. Node 22+ can also load it with `require()`.

## Get started

### ESM

```js
import { createStorefrontClient } from '@afosto/storefront';

const client = createStorefrontClient({
  storefrontToken: 'STOREFRONT_TOKEN',
});
```

### Browser

Use an ESM CDN like https://esm.sh

```html
<script type="module">
  import { createStorefrontClient } from 'https://esm.sh/@afosto/storefront@5';

  const client = createStorefrontClient({
    storefrontToken: 'STOREFRONT_TOKEN',
  });
</script>
```

## Configuration

If you would like to use the client with other configuration than the default configuration.

| Option                                    | Description                                                                                                                                                                                                                         | Default                         |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| storefrontToken (**required**)            | This is the token being used for authentication with the Afosto GraphQL storefront.                                                                                                                                                 |                                 |
| autoCreateCart                            | Whether to automatically create a cart when adding an item if there is no cart.                                                                                                                                                     | true                            |
| autoGenerateSessionID                     | Whether to automatically generate a session ID for the storefront client.                                                                                                                                                           | true                            |
| cartTokenStorageName                      | The name used for storing the cart token in storage.                                                                                                                                                                                | 'cart-token'                    |
| cartTokenStorageType                      | The type of storage you would like to use for storing the cart token `localStorage`, `sessionStorage` or `cookie`.                                                                                                                  | 'localStorage'                  |
| domain                                    | The domain for which the user token should be stored. Can be used to share the user token across sub domains. Defaults to current domain.                                                                                           |                                 |
| graphQLClientOptions                      | The <a href="https://www.npmjs.com/package/@afosto/graphql-client#user-content-custom-configuration">options</a> that are provided to the <a href="https://www.npmjs.com/package/@afosto/graphql-client">Afosto GraphQL client</a>. | {}                              |
| storeCartToken                            | Whether to store the cart token in web storage.                                                                                                                                                                                     | true                            |
| cartTokenCookieOptions                    | Customize the options used for the cart token cookie. Only applicable when `cartTokenStorageType` is set to `cookie`.                                                                                                               | {}                              |
| storeUserToken                            | Whether to store the user token in a cookie.                                                                                                                                                                                        | true                            |
| userTokenCookieOptions                    | Customize the options used for the user token cookie.                                                                                                                                                                               | {}                              |
| storageKeyPrefix                          | The prefix used for storing storefront information in web storage.                                                                                                                                                                  | 'af-'                           |
| autoCreateWishlist                        | Whether to automatically create a wishlist when adding an item if there is no wishlist.                                                                                                                                             | true                            |
| storeWishlistToken                        | Whether to store the wishlist token in web storage.                                                                                                                                                                                 | true                            |
| wishlistTokenStorageName                  | The name used for storing the wishlist token in storage.                                                                                                                                                                            | 'wishlist-token'                |
| wishlistTokenStorageType                  | The type of storage you would like to use for storing the wishlist token `localStorage`, `sessionStorage` or `cookie`.                                                                                                              | 'localStorage'                  |
| wishlistTokenCookieOptions                | Customize the options used for the wishlist token cookie. Only applicable when `wishlistTokenStorageType` is set to `cookie`.                                                                                                       | {}                              |
| wishlistDefaultLabel                      | The label used when a wishlist is created without an explicit label.                                                                                                                                                                | 'Wishlist'                      |
| wishlistDefaultExpiresInDays              | The default number of days until a wishlist expires, used when a wishlist is created without an explicit expiration.                                                                                                                | 30                              |
| autoCreateProductViewingHistory           | Whether to automatically create a product viewing history when adding an item if there is none.                                                                                                                                     | true                            |
| storeProductViewingHistoryToken           | Whether to store the product viewing history token in web storage.                                                                                                                                                                  | true                            |
| productViewingHistoryTokenStorageName     | The name used for storing the product viewing history token in storage.                                                                                                                                                             | 'product-viewing-history-token' |
| productViewingHistoryTokenStorageType     | The type of storage you would like to use for storing the product viewing history token `localStorage`, `sessionStorage` or `cookie`.                                                                                               | 'localStorage'                  |
| productViewingHistoryTokenCookieOptions   | Customize the options used for the product viewing history token cookie. Only applicable when `productViewingHistoryTokenStorageType` is set to `cookie`.                                                                           | {}                              |
| productViewingHistoryDefaultLabel         | The label used when a product viewing history is created without an explicit label.                                                                                                                                                 | 'Product viewing history'       |
| productViewingHistoryDefaultExpiresInDays | The default number of days until a product viewing history expires, used when created without an explicit expiration.                                                                                                               | 30                              |

## Examples

Before using these examples check the **Get started** section how to initialize the client.

### Create cart

Use this when you manually want to create a new cart.

```js
const cart = await client.createCart();
```

To put a signed-in customer on the new cart, pass their contact, organisation or project id.
`createCart` sends the stored user token along with it, because Afosto needs that token to link an
existing contact, organisation or project to a cart. Pass `userToken` yourself to send a different
token. When nobody is signed in, the field is left out.

```js
const cart = await client.createCart({
  customer: {
    contactId: 'contact-id',
    organisationId: 'organisation-id',
  },
});
```

### Get cart information

Fetch the cart information if a cart exists. Returns null when no cart exists.

```js
const cart = await client.getCart();
```

### Add items to cart

Add one or multiple items to the existing cart.
If the autoCreateCart option is true, it will create a new cart when a cart doesn't exist yet.

```js
const cart = await client.addCartItems([
  {
    sku: 'sku-123',
    quantity: 1,
  },
]);
```

### Remove items from the cart

Remove items from the cart by item ids.

```js
const cart = await client.removeCartItems(['item-id-1', 'item-id-2']);
```

### Add coupon code to the cart

Add a coupon code to the cart.

```js
const cart = await client.addCouponToCart('my-coupon-code');
```

### Remove coupon code from the cart

Remove a coupon code from the cart.

```js
const cart = await client.removeCouponFromCart('my-coupon-code');
```

### Set the alpha-2 country code on the cart

Set the alpha-2 country code for the cart.

```js
const cart = await client.setCountryCodeForCart('US');
```

### Create an order by confirming the cart

Confirm the cart which creates an order.

```js
const order = await client.confirmCart();
```

### Get order information

Fetch order information for an order ID. Returns null when the order doesn't exist.

```js
const order = await client.getOrder('order-id');
```

### Get channel information

Fetch channel information. Returns null when the channel doesn't exist.

```js
const channel = await client.getChannel();
```

### Sign in

```js
const user = await client.signIn({
  email: 'johndoe@example.com',
  password: '******',
});
```

### Sign in as organisation

Sign in as an organisation that has been shared with your account. This requires a default sign in first.

```js
const user = await client.signInAsOrganisation({
  organisationId: 'organisation-id',
});
```

The call is refused while the organisation is an account request that nobody approved yet. Afosto
answers with the message `organisation is unapproved`, which is how a shop tells a request that is
still being reviewed apart from an organisation the user may not use: an organisation that does not
exist answers `not found`, and a user who is not a member of it answers
`contact cannot be authorized for organisation`.

```js
try {
  await client.signInAsOrganisation({ organisationId: 'organisation-id' });
} catch (error) {
  const isPending = error?.response?.errors?.some(({ message }) =>
    message?.includes('organisation is unapproved'),
  );
  // isPending: tell the user the account request is still being reviewed.
}
```

### Sign out

```js
client.signOut();
```

### Sign out of organisation

Sign out of an organisation to go back to the users account.

```js
const user = await client.signOutOfOrganisation();
```

### Sign up

You can also optionally provide a phone number, billing address and shipping address.

```js
const user = await client.signUp({
  givenName: 'John',
  additionalName: '',
  familyName: 'Doe',
  email: 'johndoe@example.com',
  password: '******',
  phoneNumber: { countryCode: 'NL', number: '0612345678' },
  addressing: {
    billing: [
      {
        countryCode: 'NL',
        locality: 'Groningen',
        postalCode: '9726 AC',
        addressLine1: 'Stationsweg 1',
        thoroughfare: 'Stationsweg',
        premiseNumber: 1,
      },
    ],
  },
});
```

An address is written in camelCase, the same way it comes back from the API: `addressLine1`,
`addressLine2` and `addressLine3` are sent to Afosto as `address_line_1`, `address_line_2` and
`address_line_3`.

### Request a business account

Register a user together with an account request for the organisation it orders for. The user is
signed in right away, but the organisation can only be used once an administrator approves the
request in Afosto: until then `signInAsOrganisation` is refused with the message
`organisation is unapproved` (see [Sign in as organisation](#sign-in-as-organisation)) and confirming
a cart for the organisation fails with the validation error `ORGANISATION_UNAPPROVED`.

So do not call `signInAsOrganisation` right after the request: it fails until the request is
approved. Show the user that the request has been filed and is being reviewed, and let them sign in
to the organisation once they receive the approval email from Afosto.

Of the organisation only `name` is required. `registration` is the VAT registration, `cocNumber` the
chamber of commerce number, and `administrationEmail` defaults to the email of the user.

```js
const user = await client.requestBusinessAccount({
  givenName: 'John',
  additionalName: '',
  familyName: 'Doe',
  email: 'johndoe@example.com',
  password: '******',
  phoneNumber: { countryCode: 'NL', number: '0612345678' },
  organisation: {
    name: 'Example B.V.',
    cocNumber: '12345678',
    registration: { countryCode: 'NL', number: 'NL123456789B01' },
    administrationEmail: 'administration@example.com',
    phoneNumbers: [{ countryCode: 'NL', number: '0612345678' }],
    addressing: {
      billing: [
        {
          countryCode: 'NL',
          locality: 'Groningen',
          postalCode: '9726 AC',
          addressLine1: 'Stationsweg 1',
          thoroughfare: 'Stationsweg',
          premiseNumber: 1,
        },
      ],
    },
  },
});
```

### Get current user

Get the current user information or null when the user isn't signed in.

```js
const user = client.getUser();
```

### Request password reset

This will send a password reset email to the provided email address.

```js
const isSuccessful = await client.requestPasswordReset({
  email: 'johndoe@example.com',
});
```

### Reset password

Provide the reset password token and the new password.

```js
const isSuccessful = await client.resetPassword({
  token: 'reset-password-token',
  newPassword: '********',
});
```

### Request user verification

This will send a verification email to the provided email address.

```js
const isSuccessful = await client.requestUserVerification({
  email: 'johndoe@example.com',
});
```

### Verify user

Verify the user by providing a verification token.

```js
const user = await client.verifyUser({
  token: 'verification-token',
});
```

### Change password

Change the password for the user that's signed in.
The password field is the current password.

```js
const user = await client.changePassword({
  password: '******',
  newPassword: '********',
});
```

### Get account information

Get the account information for the user that's signed in.

```js
const account = await client.getAccountInformation();
```

### Get account balance

Get the account balance for the user that's signed in.

```js
const balance = await client.getAccountBalance();
```

### Update account information

Update the account information for the user that's signed in.
You only have to provide the information that you would like to update.

```js
const account = await client.updateAccountInformation({
  email: 'janedoe@example.com',
  givenName: 'Jane',
  additionalName: '',
  familyName: 'Doe',
});
```

### List account orders

Get all account orders from the user that's signed in.

```js
const { orders, pageInfo } = await client.getAccountOrders();
```

### Get account order

Get a specific account order by ID.

```js
const order = await client.getAccountOrder('order-id');
```

### List account outstanding orders

Get all account outstanding orders from the user that's signed in.

```js
const { orders } = await client.getAccountOutstandingOrders();
```

### Reorder a previous account order

Create a new cart from an existing order in an account.
Optionally you can pass in an ID to create the new cart with.

```js
const order = await client.reorderAccountOrder({
  orderId: 'order-id',
  cartId: 'cart-id',
});
```

### List account projects

Get all account projects from the user that's signed in.

```js
const { projects, pageInfo } = await client.getAccountProjects();
```

### Invite user to account organisation

Invite a user to get account access to your organisation.

```js
const { users } = await client.inviteUserToAccountOrganisation({
  organisationId: 'organisation-id',
  user: {
    email: 'johndoe@example.com',
    role: 'user',
  },
});
```

### Update a users role for account organisation

Update the role a user has for an account organisation.

```js
const { users } = await client.updateUserRoleInAccountOrganisation({
  organisationId: 'organisation-id',
  userId: 'user-id',
  role: 'admin',
});
```

### Remove user from account organisation

Remove a user with account access from your organisation.

```js
const { users } = await client.removeUserFromAccountOrganisation({
  organisationId: 'organisation-id',
  userId: 'user-id',
});
```

### List account organisation users

Get the users that have account access to your organisation.

```js
const { users } = await client.getAccountOrganisationUsers();
```

### Update information of account organisation

Update the information of the organisation the user is signed in to.

```js
const account = await client.updateOrganisationOnAccount({
  id: 'organisation-id',
  name: 'My organisation',
});
```

### List Return Merchandise Authorizations (RMAS)

Get all Return Merchandise Authorizations (RMAS) for the user that's signed in.

```js
const { rmas, pageInfo } = await client.getAccountRmas();
```

### Get Return Merchandise Authorization (RMA)

Get a Return Merchandise Authorizations (RMA) for the user that's signed in.

```js
const rma = await client.getAccountRma('rma-id');
```

### Create a Return Merchandise Authorization (RMA)

Create a Return Merchandise Authorization (RMA) for the user that's signed in.

```js
const rma = await client.createAccountRma({
  channelId: 'channel-id',
});
```

### Delete a Return Merchandise Authorization (RMA)

Delete a Return Merchandise Authorization (RMA) for the user that's signed in.

```js
const isSuccessfull = await client.deleteAccountRma('rma-id');
```

### Update a Return Merchandise Authorization (RMA)

Update a Return Merchandise Authorization (RMA) for the user that's signed in.

```js
const rma = await client.updateAccountRma({
  id: 'rma-id',
  status: 'OPEN',
});
```

### Add items to a Return Merchandise Authorization (RMA)

Add items to a Return Merchandise Authorization (RMA) for the user that's signed in.

```js
const rma = await client.createAccountRmaItems({
  rmaId: 'rma-id',
  items: [
    {
      sku: 'sku-123',
      orderId: 'order-id',
      reason: 'DAMAGED',
      contactNote: 'There are scratches on it',
    },
  ],
});
```

### Delete items from a Return Merchandise Authorization (RMA)

Delete items from a Return Merchandise Authorization (RMA) for the user that's signed in.

```js
const rma = await client.deleteAccountRmaItems({
  rmaId: 'rma-id',
  items: ['rma-item-id-1', 'rma-item-id-2'],
});
```

### Update items on a Return Merchandise Authorization (RMA)

Update items on a Return Merchandise Authorization (RMA) for the user that's signed in.

```js
const rma = await client.updateAccountRmaItems({
  rmaId: 'rma-id',
  items: [
    {
      id: 'rma-item-id-1',
      reason: 'DAMAGED',
      contactNote: 'There are scratches on it',
    },
  ],
});
```

### Search for available Return Merchandise Authorization (RMA) items

Search for available items that can be added to a Return Merchandise Authorization (RMA) for the user that's signed in.

```js
const { items, pageInfo } = await client.searchAccountRmaItems({
  first: 20,
  after: 'next-page-token', // Can be empty for first page
  // If you need filters
  filters: {
    orderId: 'order-id',
    sku: 'sku-123',
  },
});
```

### Subscribe to stock updates

Get stock updates for the given SKU on the given email address.

```js
const subscription = await client.createStockUpdateSubscription({
  email: 'janedoe@example.com',
  sku: 'sku-123',
});
```

### Approve stock updates subscription

Approve a requested stock update subscription with a token.

```js
const subscription = await client.approveStockUpdateSubscription(
  '87ff9149-dcca-4cd7-a154-b03c5cbf62c3',
);
```

### Remove stock updates subscriptions

Remove all stock update subscriptions for an email address with a token.

```js
const subscription = await client.removeStockUpdateSubscription(
  'ef34c272-b1ee-41b3-9e07-01e792405747',
);
```

### Create a wishlist

Create a wishlist to store items in.

```js
const wishlist = await client.createWishlist({ label: 'my-wishlist', expiresAt: 1732888670242 });
```

### Get a wishlist

Get a wishlist by token.

```js
const wishlist = await client.getWishlist('f8b1bb3c-0f9f-4b9c-a474-0ea0f5809aed');
```

### Update a wishlist

Update a wishlists label and expiration date.

```js
const wishlist = await client.updateWishlist({
  label: 'my-updated-wishlist',
  expiresAt: 1732999670242,
});
```

### Delete a wishlist

Delete a wishlist by token.

```js
const wishlist = await client.deleteWishlist();
```

### Add an item to a wishlist

Add an item to a wishlist by SKU.

```js
const wishlist = await client.addWishlistItem({
  sku: 'sku-123',
  quantity: 2,
  metaData: {},
  expiresAt: 1732999670242,
});
```

### Remove an item from a wishlist

Remove an item from a wishlist by its id. Every item on a wishlist has an `id`.

```js
const wishlist = await client.removeWishlistItem({ id: item.id });
```

Removing by SKU still works, but only for an item that was added without `metaData`. The same SKU with different `metaData` is a different item, so use the id.

```js
const wishlist = await client.removeWishlistItem({ sku: 'sku-123' });
// or
const wishlist = await client.removeWishlistItem('sku-123');
```

### Create a product viewing history

Create a history of items the user has viewed.

```js
const viewingHistory = await client.createProductViewingHistory({
  label: 'my-viewing-history',
  expiresAt: 1732888670242,
});
```

### Get a product viewing history

Get a product viewing history by token.

```js
const viewingHistory = await client.getProductViewingHistory();
```

### Update a product viewing history

Update a product viewing history label and expiration date.

```js
const viewingHistory = await client.updateProductViewingHistory({
  label: 'my-updated-viewing-history',
  expiresAt: 1732999670242,
});
```

### Delete a product viewing history

Delete a product viewing history by token.

```js
const viewingHistory = await client.deleteProductViewingHistory();
```

### Add an item to a product viewing history

Add an item to a product viewing history by SKU.

```js
const viewingHistory = await client.addProductViewingHistoryItem({
  sku: 'sku-123',
  metaData: {},
  expiresAt: 1732999670242,
  viewedAt: 1768299944000,
});
```

## Custom queries / mutations

You can also write your own queries and mutations. For the available fields, queries and mutations you can check the <a href="https://afosto.app/graphql">Afosto GraphQL storefront</a>.

### Storefront

For storefront related queries/mutations:

```js
import { gql } from '@afosto/storefront';

// Write your GQL query / mutation
const query = gql`
  query getCart($id: String!) {
    cart(id: $id) {
      subtotal
      total
      items {
        ids
        image
        label
        sku
      }
    }
  }
`;

// Define your variables
const variables = {
  id: 'my_cart_token',
};

// Execute the GQL query / mutation
const response = await client.query(query, variables);
```

### Account

For account related queries/mutations:

```js
import { gql } from '@afosto/storefront';

// Write your GQL query / mutation
const query = gql`
  query getAccount {
    account {
      email
      given_name
      additional_name
      family_name
    }
  }
`;

// Execute the GQL query / mutation
const response = await client.queryAccount(query);
```

## Development

```sh
pnpm install
pnpm test        # Vitest
pnpm lint        # oxlint
pnpm format      # oxfmt
pnpm typecheck
pnpm build       # tsdown, writes dist/
```

Branch names look like `Type/short-description`, for example `Fix/cart-token-expiry`. The type is one of `Feature`, `Fix`, `Chore`, `Refactor`, `Docs`, `Test` or `CI`. The PR title follows the branch name.

Add a changeset to a PR that changes the package with `pnpm changeset`. Merging to `main` opens a "Version Packages" PR, and merging that PR publishes to npm.
