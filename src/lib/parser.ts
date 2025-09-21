import Papa from 'papaparse'
import type { Sale, Product, Expense, Tax, Employee, Customer } from '../types'

export interface ParsedData<T> {
  data: T[]
  errors: string[]
  meta: {
    delimiter: string
    linebreak: string
    aborted: boolean
    truncated: boolean
    cursor: number
  }
}

/**
 * Parse CSV data with automatic type conversion
 */
export function parseCSVData<T>(csvText: string, transformRow: (row: any) => T): ParsedData<T> {
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      transform: (value: string, field: string) => {
        // Auto-convert numeric fields
        if (field.includes('price') || field.includes('amount') || field.includes('value') || 
            field.includes('quantity') || field.includes('rate') || field.includes('salary') || field.includes('bonus')) {
          const num = parseFloat(value)
          return isNaN(num) ? value : num
        }
        return value.trim()
      },
      complete: (results) => {
        try {
          const transformedData = results.data.map(transformRow).filter(Boolean)
          resolve({
            data: transformedData,
            errors: results.errors.map(err => err.message),
            meta: results.meta
          })
        } catch (error) {
          reject(new Error(`Data transformation error: ${error.message}`))
        }
      },
      error: (error) => {
        reject(new Error(`CSV parsing error: ${error.message}`))
      }
    })
  })
}

/**
 * Load and parse Sales CSV
 */
export async function loadSalesData(csvPath: string): Promise<ParsedData<Sale>> {
  const response = await fetch(csvPath)
  if (!response.ok) throw new Error(`Failed to load ${csvPath}: ${response.statusText}`)
  
  const csvText = await response.text()
  return parseCSVData(csvText, (row: any): Sale => ({
    id: String(row.id),
    date: row.date,
    product: row.product,
    category: row.category,
    quantity: Number(row.quantity) || 0,
    unit_price: Number(row.unit_price) || 0,
    total: Number(row.total) || 0,
    customer_region: row.customer_region
  }))
}

/**
 * Load and parse Products CSV
 */
export async function loadProductsData(csvPath: string): Promise<ParsedData<Product>> {
  const response = await fetch(csvPath)
  if (!response.ok) throw new Error(`Failed to load ${csvPath}: ${response.statusText}`)
  
  const csvText = await response.text()
  return parseCSVData(csvText, (row: any): Product => ({
    id: String(row.id),
    name: row.name,
    category: row.category,
    supplier: row.supplier,
    cost_price: Number(row.cost_price) || 0,
    stock_quantity: Number(row.stock_quantity) || 0
  }))
}

/**
 * Load and parse Expenses CSV
 */
export async function loadExpensesData(csvPath: string): Promise<ParsedData<Expense>> {
  const response = await fetch(csvPath)
  if (!response.ok) throw new Error(`Failed to load ${csvPath}: ${response.statusText}`)
  
  const csvText = await response.text()
  return parseCSVData(csvText, (row: any): Expense => ({
    id: String(row.id),
    date: row.date,
    expense_type: row.expense_type,
    category: row.category,
    amount: Number(row.amount) || 0,
    description: row.description
  }))
}

/**
 * Load and parse Taxes CSV
 */
export async function loadTaxesData(csvPath: string): Promise<ParsedData<Tax>> {
  const response = await fetch(csvPath)
  if (!response.ok) throw new Error(`Failed to load ${csvPath}: ${response.statusText}`)
  
  const csvText = await response.text()
  return parseCSVData(csvText, (row: any): Tax => ({
    id: String(row.id),
    date: row.date,
    tax_type: row.tax_type,
    base_value: Number(row.base_value) || 0,
    tax_rate: Number(row.tax_rate) || 0,
    tax_amount: Number(row.tax_amount) || 0
  }))
}

/**
 * Load and parse Employees CSV
 */
export async function loadEmployeesData(csvPath: string): Promise<ParsedData<Employee>> {
  const response = await fetch(csvPath)
  if (!response.ok) throw new Error(`Failed to load ${csvPath}: ${response.statusText}`)
  
  const csvText = await response.text()
  return parseCSVData(csvText, (row: any): Employee => ({
    id: String(row.id),
    name: row.name,
    role: row.role,
    salary: Number(row.salary) || 0,
    bonus: Number(row.bonus) || 0,
    hire_date: row.hire_date
  }))
}

/**
 * Load and parse Customers CSV
 */
export async function loadCustomersData(csvPath: string): Promise<ParsedData<Customer>> {
  const response = await fetch(csvPath)
  if (!response.ok) throw new Error(`Failed to load ${csvPath}: ${response.statusText}`)
  
  const csvText = await response.text()
  return parseCSVData(csvText, (row: any): Customer => ({
    id: String(row.id),
    name: row.name,
    region: row.region,
    purchase_count: Number(row.purchase_count) || 0,
    lifetime_value: Number(row.lifetime_value) || 0
  }))
}

/**
 * Load all CSV files at once
 */
export async function loadAllData() {
  try {
    const [sales, products, expenses, taxes, employees, customers] = await Promise.all([
      loadSalesData('/mockdata/sales.csv'),
      loadProductsData('/mockdata/products.csv'),
      loadExpensesData('/mockdata/expenses.csv'),
      loadTaxesData('/mockdata/taxes.csv'),
      loadEmployeesData('/mockdata/employees.csv'),
      loadCustomersData('/mockdata/customers.csv')
    ])

    return {
      sales: sales.data,
      products: products.data,
      expenses: expenses.data,
      taxes: taxes.data,
      employees: employees.data,
      customers: customers.data,
      errors: [
        ...sales.errors,
        ...products.errors,
        ...expenses.errors,
        ...taxes.errors,
        ...employees.errors,
        ...customers.errors
      ]
    }
  } catch (error) {
    throw new Error(`Failed to load data: ${error.message}`)
  }
}