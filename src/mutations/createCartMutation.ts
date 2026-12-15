import { gql } from '@afosto/graphql-client';
import { CoreCartFragment } from '../fragments/CoreCartFragment';
import type { Cart, ContactInput, OrganisationInput } from '../types';

export interface CreateCartInputCustomer {
  contact?: ContactInput;
  contactId?: string;
  organisation?: OrganisationInput;
  organisationId?: string;
  projectId?: string;
  /**
   * The token of the signed-in customer. Afosto needs it to put an existing contact,
   * organisation or project on a cart created with the storefront token. `createCart` fills it
   * in with the stored user token when you leave it out.
   */
  userToken?: string;
  notes?: string;
  reference?: string;
  locale?: string;
}

export interface CreateCartInput {
  cartInput: {
    id?: string;
    customer?: CreateCartInputCustomer;
    coupons?: string[];
    countryCode?: string;
    currency?: string;
    sessionId?: string;
    successReturnUrl?: string;
    failureReturnUrl?: string;
  };
}

export interface CreateCartResponse {
  createCart: {
    cart: Cart;
  };
}

export const createCartMutation = gql`
  ${CoreCartFragment}
  mutation CreateCart($cart_input: CartInput!) {
    createCart(input: $cart_input) {
      cart {
        ...CoreCartFragment
      }
    }
  }
`;
