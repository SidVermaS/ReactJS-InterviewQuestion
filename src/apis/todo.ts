import type { TodoResponse } from "@/types";

export const getTodos = async ({ page, limit = 10 }: { page: number; limit?: number }): Promise<TodoResponse> => {
    if (page > 0) {
        page -= 1
    }
    page=page*limit
    const params = new URLSearchParams({
        skip: page.toString(),
        limit: limit.toString()
    })
    const response = await fetch(`https://dummyjson.com/todos?${params.toString()}`,)
    return await response.json()
}