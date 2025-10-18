import { NextResponse } from "next/server"

export async function GET() {
  try {
    const SHEET_ID = "1sAMu2UNk-NCal281qeFH9UnRpQq8YkY8HW9hwnd-ptc"
    const API_KEY = "AIzaSyCKJWfmmlacsY2vx9tgOxfH-Nl_aBFzefI"
    const RANGE = "Sheet1!A2:F" // Assuming data starts from row 2 (row 1 has headers)

    // Fetch data from Google Sheets
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(`Google Sheets API error: ${response.status}`)
    }

    const data = await response.json()

    // Transform Google Sheets data to menu items format
    const dynamicMenuItems =
      data.values?.map((row: string[], index: number) => ({
        id: Number.parseInt(row[0]) || index + 9, // Use sheet ID or fallback to index + 9 (after static items)
        name: row[1] || "",
        price: Number.parseFloat(row[2]) || 0,
        description: row[3] || "",
        image: row[4] || "/placeholder.svg",
        category: row[5]?.toLowerCase() || "other",
      })) || []

    return NextResponse.json(dynamicMenuItems)
  } catch (error) {
    console.error("Error fetching menu items from Google Sheets:", error)
    return NextResponse.json({ error: "Failed to fetch menu items" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const newItem = await request.json()

    // Validate required fields
    if (!newItem.name || !newItem.price || !newItem.category || !newItem.description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // This requires additional setup with service account credentials
    // For now, returning the item structure that would be added
    const menuItem = {
      id: Date.now(),
      name: newItem.name,
      price: Number.parseFloat(newItem.price),
      description: newItem.description,
      image: newItem.image || "/placeholder.svg",
      category: newItem.category.toLowerCase(),
    }

    // TODO: Implement Google Sheets append operation
    // const appendUrl = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}:append?valueInputOption=RAW&key=${API_KEY}`

    return NextResponse.json(menuItem, { status: 201 })
  } catch (error) {
    console.error("Error creating menu item:", error)
    return NextResponse.json({ error: "Failed to create menu item" }, { status: 500 })
  }
}
