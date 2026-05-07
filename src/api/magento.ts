const GRAPHQL_URL = '/graphql'

export interface MagentoCategory {
  id: number
  name: string
  parentName: string
}

export interface MagentoProduct {
  id: number
  sku: string
  name: string
  description: string
  image: string
  price: number
  currency: string
}

export interface MagentoOrder {
  number: string
  order_date: string
  status: string
  total: { grand_total: { value: number; currency: string } }
  items: { product_name: string; product_sku: string; quantity_ordered: number; product_sale_price: { value: number } }[]
}

async function gql<T>(query: string, variables?: Record<string, unknown>, token?: string): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`
  const res = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
  })
  const json = await res.json()
  if (json.errors) throw new Error(json.errors[0].message)
  return json.data
}

export async function getCategories(): Promise<MagentoCategory[]> {
  const data = await gql<{
    categoryList: { id: number; name: string; children: { id: number; name: string; product_count: number }[] }[]
  }>(`{
    categoryList(filters: { parent_id: { eq: "2" } }) {
      id name
      children { id name product_count }
    }
  }`)

  const result: MagentoCategory[] = []
  for (const parent of data.categoryList) {
    for (const child of parent.children ?? []) {
      if (child.product_count > 0) {
        result.push({ id: child.id, name: child.name, parentName: parent.name })
      }
    }
  }
  return result
}

const PRODUCT_FIELDS = `
  id sku name
  description { html }
  small_image { url }
  price_range { minimum_price { regular_price { value currency } } }
`

function mapProduct(item: any): MagentoProduct {
  return {
    id: item.id,
    sku: item.sku,
    name: item.name,
    description: item.description?.html ?? '',
    image: item.small_image?.url ?? '',
    price: item.price_range.minimum_price.regular_price.value,
    currency: item.price_range.minimum_price.regular_price.currency,
  }
}

export async function getProducts(categoryId?: number, pageSize = 20): Promise<MagentoProduct[]> {
  const filter = categoryId ? `, filter: { category_id: { eq: "${categoryId}" } }` : ''
  const data = await gql<{ products: { items: any[] } }>(`{
    products(search: ""${filter}, pageSize: ${pageSize}) {
      items { ${PRODUCT_FIELDS} }
    }
  }`)
  return data.products.items.map(mapProduct)
}

export async function getProductBySku(sku: string): Promise<MagentoProduct | null> {
  const data = await gql<{ products: { items: any[] } }>(`{
    products(filter: { sku: { eq: "${sku}" } }) {
      items { ${PRODUCT_FIELDS} }
    }
  }`)
  return data.products.items[0] ? mapProduct(data.products.items[0]) : null
}

export async function loginCustomer(email: string, password: string): Promise<string> {
  const data = await gql<{ generateCustomerToken: { token: string } }>(
    `mutation Login($email: String!, $password: String!) {
      generateCustomerToken(email: $email, password: $password) { token }
    }`,
    { email, password }
  )
  return data.generateCustomerToken.token
}

export async function registerCustomer(
  firstname: string,
  lastname: string,
  email: string,
  password: string
): Promise<void> {
  await gql(
    `mutation Register($firstname: String!, $lastname: String!, $email: String!, $password: String!) {
      createCustomerV2(input: {
        firstname: $firstname
        lastname: $lastname
        email: $email
        password: $password
      }) {
        customer { email }
      }
    }`,
    { firstname, lastname, email, password }
  )
}

export async function getCustomerInfo(token: string): Promise<{ firstname: string; lastname: string; email: string } | null> {
  try {
    const data = await gql<{ customer: { firstname: string; lastname: string; email: string } }>(
      `{ customer { firstname lastname email } }`,
      undefined,
      token
    )
    return data.customer
  } catch {
    return null
  }
}

export async function getCustomerOrders(token: string): Promise<MagentoOrder[]> {
  try {
    const data = await gql<{
      customer: {
        orders: {
          items: MagentoOrder[]
        }
      }
    }>(
      `{
        customer {
          orders(pageSize: 20) {
            items {
              number
              order_date
              status
              total { grand_total { value currency } }
              items { product_name product_sku quantity_ordered product_sale_price { value } }
            }
          }
        }
      }`,
      undefined,
      token
    )
    return data.customer.orders.items
  } catch {
    return []
  }
}
