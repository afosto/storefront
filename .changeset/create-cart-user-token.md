---
'@afosto/storefront': minor
---

`createCart` now sends the signed-in customer's user token when the customer carries a `contactId`,
`organisationId` or `projectId`. Afosto needs that token to put an existing contact, organisation or
project on a cart created with the storefront token, and will soon refuse the request without it.
Pass `customer.userToken` to send a different token; when nobody is signed in the field is left out.
`CreateCartInputCustomer` and `CustomerInput` have a new optional `userToken` field.
