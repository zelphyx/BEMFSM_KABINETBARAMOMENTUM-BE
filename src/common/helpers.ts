export function generateSlug(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

export function createResponse(data: any, message: string, statusCode = 200) {
    return {
        statusCode,
        message,
        data,
    };
}

export function createPaginatedResponse(
    data: any[],
    total: number,
    page: number,
    limit: number,
    message: string,
) {
    return {
        statusCode: 200,
        message,
        data,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
}
