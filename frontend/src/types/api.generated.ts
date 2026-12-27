/* eslint-disable */
// BU DOSYA OTOMATİK ÜRETİLİR — elle düzenlemeyin.
// Kaynak: http://localhost:5080/swagger/v1/swagger.json
// Yeniden üretmek için: npm run gen:api-types

export interface paths {
    "/api/admin/tariffs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["TariffDto"][];
                        "application/json": components["schemas"]["TariffDto"][];
                        "text/json": components["schemas"]["TariffDto"][];
                    };
                };
            };
        };
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["TariffRequest"];
                    "text/json": components["schemas"]["TariffRequest"];
                    "application/*+json": components["schemas"]["TariffRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["TariffDto"];
                        "application/json": components["schemas"]["TariffDto"];
                        "text/json": components["schemas"]["TariffDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/tariffs/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["TariffRequest"];
                    "text/json": components["schemas"]["TariffRequest"];
                    "application/*+json": components["schemas"]["TariffRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["TariffDto"];
                        "application/json": components["schemas"]["TariffDto"];
                        "text/json": components["schemas"]["TariffDto"];
                    };
                };
            };
        };
        post?: never;
        delete: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SettingsDto"];
                        "application/json": components["schemas"]["SettingsDto"];
                        "text/json": components["schemas"]["SettingsDto"];
                    };
                };
            };
        };
        put: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["UpdateSettingsRequest"];
                    "text/json": components["schemas"]["UpdateSettingsRequest"];
                    "application/*+json": components["schemas"]["UpdateSettingsRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SettingsDto"];
                        "application/json": components["schemas"]["SettingsDto"];
                        "text/json": components["schemas"]["SettingsDto"];
                    };
                };
            };
        };
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["AdminUserDto"][];
                        "application/json": components["schemas"]["AdminUserDto"][];
                        "text/json": components["schemas"]["AdminUserDto"][];
                    };
                };
            };
        };
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["CreateUserRequest"];
                    "text/json": components["schemas"]["CreateUserRequest"];
                    "application/*+json": components["schemas"]["CreateUserRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["AdminUserDto"];
                        "application/json": components["schemas"]["AdminUserDto"];
                        "text/json": components["schemas"]["AdminUserDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["UpdateUserRequest"];
                    "text/json": components["schemas"]["UpdateUserRequest"];
                    "application/*+json": components["schemas"]["UpdateUserRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["AdminUserDto"];
                        "application/json": components["schemas"]["AdminUserDto"];
                        "text/json": components["schemas"]["AdminUserDto"];
                    };
                };
            };
        };
        post?: never;
        delete: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/abandoned": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["AbandonedSessionDto"][];
                        "application/json": components["schemas"]["AbandonedSessionDto"][];
                        "text/json": components["schemas"]["AbandonedSessionDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/permits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    status?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["DisabledPermitDto"][];
                        "application/json": components["schemas"]["DisabledPermitDto"][];
                        "text/json": components["schemas"]["DisabledPermitDto"][];
                    };
                };
            };
        };
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["AdminCreatePermitRequest"];
                    "text/json": components["schemas"]["AdminCreatePermitRequest"];
                    "application/*+json": components["schemas"]["AdminCreatePermitRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["DisabledPermitDto"];
                        "application/json": components["schemas"]["DisabledPermitDto"];
                        "text/json": components["schemas"]["DisabledPermitDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/permits/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["UpdatePermitRequest"];
                    "text/json": components["schemas"]["UpdatePermitRequest"];
                    "application/*+json": components["schemas"]["UpdatePermitRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["DisabledPermitDto"];
                        "application/json": components["schemas"]["DisabledPermitDto"];
                        "text/json": components["schemas"]["DisabledPermitDto"];
                    };
                };
            };
        };
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/lots": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["LotSummaryDto"][];
                        "application/json": components["schemas"]["LotSummaryDto"][];
                        "text/json": components["schemas"]["LotSummaryDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/lots/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    code: string;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["UpdateLotRequest"];
                    "text/json": components["schemas"]["UpdateLotRequest"];
                    "application/*+json": components["schemas"]["UpdateLotRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["LotSummaryDto"];
                        "application/json": components["schemas"]["LotSummaryDto"];
                        "text/json": components["schemas"]["LotSummaryDto"];
                    };
                };
            };
        };
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/slots/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["UpdateSlotRequest"];
                    "text/json": components["schemas"]["UpdateSlotRequest"];
                    "application/*+json": components["schemas"]["UpdateSlotRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SlotDto"];
                        "application/json": components["schemas"]["SlotDto"];
                        "text/json": components["schemas"]["SlotDto"];
                    };
                };
            };
        };
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/lots/{code}/ev-chargers/complete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    code: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["LotSummaryDto"];
                        "application/json": components["schemas"]["LotSummaryDto"];
                        "text/json": components["schemas"]["LotSummaryDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/audit-logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    limit?: number;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["AuditLogDto"][];
                        "application/json": components["schemas"]["AuditLogDto"][];
                        "text/json": components["schemas"]["AuditLogDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/privacy-requests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["PrivacyRequestDto"][];
                        "application/json": components["schemas"]["PrivacyRequestDto"][];
                        "text/json": components["schemas"]["PrivacyRequestDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/privacy-requests/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["UpdatePrivacyRequest"];
                    "text/json": components["schemas"]["UpdatePrivacyRequest"];
                    "application/*+json": components["schemas"]["UpdatePrivacyRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["PrivacyRequestDto"];
                        "application/json": components["schemas"]["PrivacyRequestDto"];
                        "text/json": components["schemas"]["PrivacyRequestDto"];
                    };
                };
            };
        };
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/demo-data": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["DemoDataResultDto"];
                        "application/json": components["schemas"]["DemoDataResultDto"];
                        "text/json": components["schemas"]["DemoDataResultDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/privacy/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["PrivacyStatusDto"];
                        "application/json": components["schemas"]["PrivacyStatusDto"];
                        "text/json": components["schemas"]["PrivacyStatusDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/privacy/legacy-migration": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["LegacyMigrationResultDto"];
                        "application/json": components["schemas"]["LegacyMigrationResultDto"];
                        "text/json": components["schemas"]["LegacyMigrationResultDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/privacy/dp-releases/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["DpPublishResultDto"];
                        "application/json": components["schemas"]["DpPublishResultDto"];
                        "text/json": components["schemas"]["DpPublishResultDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/subscriptions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    status?: string;
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SubscriptionDto"][];
                        "application/json": components["schemas"]["SubscriptionDto"][];
                        "text/json": components["schemas"]["SubscriptionDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/subscriptions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["UpdateSubscriptionRequest"];
                    "text/json": components["schemas"]["UpdateSubscriptionRequest"];
                    "application/*+json": components["schemas"]["UpdateSubscriptionRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SubscriptionDto"];
                        "application/json": components["schemas"]["SubscriptionDto"];
                        "text/json": components["schemas"]["SubscriptionDto"];
                    };
                };
            };
        };
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/subscriptions/report": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    year?: number;
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SubscriptionReportDto"];
                        "application/json": components["schemas"]["SubscriptionReportDto"];
                        "text/json": components["schemas"]["SubscriptionReportDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["SessionLoginRequest"];
                    "text/json": components["schemas"]["SessionLoginRequest"];
                    "application/*+json": components["schemas"]["SessionLoginRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["LoginResponse"];
                        "application/json": components["schemas"]["LoginResponse"];
                        "text/json": components["schemas"]["LoginResponse"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["RefreshSessionRequest"];
                    "text/json": components["schemas"]["RefreshSessionRequest"];
                    "application/*+json": components["schemas"]["RefreshSessionRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["RefreshableLoginResponse"];
                        "application/json": components["schemas"]["RefreshableLoginResponse"];
                        "text/json": components["schemas"]["RefreshableLoginResponse"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["RefreshSessionRequest"];
                    "text/json": components["schemas"]["RefreshSessionRequest"];
                    "application/*+json": components["schemas"]["RefreshSessionRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/register": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["RegisterRequest"];
                    "text/json": components["schemas"]["RegisterRequest"];
                    "application/*+json": components["schemas"]["RegisterRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["LoginResponse"];
                        "application/json": components["schemas"]["LoginResponse"];
                        "text/json": components["schemas"]["LoginResponse"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["UserDto"];
                        "application/json": components["schemas"]["UserDto"];
                        "text/json": components["schemas"]["UserDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/mobility/lots/{code}/outlook": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    code: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["LotOutlookDto"];
                        "application/json": components["schemas"]["LotOutlookDto"];
                        "text/json": components["schemas"]["LotOutlookDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/mobility/model": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/mobility/impact": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    days?: number;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ImpactSummaryDto"];
                        "application/json": components["schemas"]["ImpactSummaryDto"];
                        "text/json": components["schemas"]["ImpactSummaryDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/mobility/guidance": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["GuidanceRequest"];
                    "text/json": components["schemas"]["GuidanceRequest"];
                    "application/*+json": components["schemas"]["GuidanceRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["GuidanceResultDto"];
                        "application/json": components["schemas"]["GuidanceResultDto"];
                        "text/json": components["schemas"]["GuidanceResultDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/open/occupancy": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["OpenOccupancyResponse"];
                        "application/json": components["schemas"]["OpenOccupancyResponse"];
                        "text/json": components["schemas"]["OpenOccupancyResponse"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/open/entries/hourly": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                    from?: string;
                    to?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["OpenHourlyEntriesResponse"];
                        "application/json": components["schemas"]["OpenHourlyEntriesResponse"];
                        "text/json": components["schemas"]["OpenHourlyEntriesResponse"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/review-queue": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ReviewItemDto"][];
                        "application/json": components["schemas"]["ReviewItemDto"][];
                        "text/json": components["schemas"]["ReviewItemDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/review-queue/{id}/resolve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["ResolveReviewRequest"];
                    "text/json": components["schemas"]["ResolveReviewRequest"];
                    "application/*+json": components["schemas"]["ResolveReviewRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["GateDecisionResponse"];
                        "application/json": components["schemas"]["GateDecisionResponse"];
                        "text/json": components["schemas"]["GateDecisionResponse"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/sessions/active": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SessionDto"][];
                        "application/json": components["schemas"]["SessionDto"][];
                        "text/json": components["schemas"]["SessionDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/reservations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                    when?: string;
                    plate?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ReservationDto"][];
                        "application/json": components["schemas"]["ReservationDto"][];
                        "text/json": components["schemas"]["ReservationDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/gate-events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                    limit?: number;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["GateEventDto"][];
                        "application/json": components["schemas"]["GateEventDto"][];
                        "text/json": components["schemas"]["GateEventDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/manual-entry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["ManualPlateRequest"];
                    "text/json": components["schemas"]["ManualPlateRequest"];
                    "application/*+json": components["schemas"]["ManualPlateRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["GateDecisionResponse"];
                        "application/json": components["schemas"]["GateDecisionResponse"];
                        "text/json": components["schemas"]["GateDecisionResponse"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/manual-exit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["ManualPlateRequest"];
                    "text/json": components["schemas"]["ManualPlateRequest"];
                    "application/*+json": components["schemas"]["ManualPlateRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["GateDecisionResponse"];
                        "application/json": components["schemas"]["GateDecisionResponse"];
                        "text/json": components["schemas"]["GateDecisionResponse"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/sessions/{id}/cash-payment": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["PaymentResultDto"];
                        "application/json": components["schemas"]["PaymentResultDto"];
                        "text/json": components["schemas"]["PaymentResultDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/vehicles/{plate}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    plate: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["VehicleOwnerDto"][];
                        "application/json": components["schemas"]["VehicleOwnerDto"][];
                        "text/json": components["schemas"]["VehicleOwnerDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/vehicles/{id}/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["VehicleOwnerDto"];
                        "application/json": components["schemas"]["VehicleOwnerDto"];
                        "text/json": components["schemas"]["VehicleOwnerDto"];
                    };
                };
            };
        };
        delete: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["VehicleOwnerDto"];
                        "application/json": components["schemas"]["VehicleOwnerDto"];
                        "text/json": components["schemas"]["VehicleOwnerDto"];
                    };
                };
            };
        };
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/slots/{code}/override": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: {
                    lot?: string;
                };
                header?: never;
                path: {
                    code: string;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["SlotOverrideRequest"];
                    "text/json": components["schemas"]["SlotOverrideRequest"];
                    "application/*+json": components["schemas"]["SlotOverrideRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SlotDto"];
                        "application/json": components["schemas"]["SlotDto"];
                        "text/json": components["schemas"]["SlotDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/slots/{id}/detail": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SlotDetailDto"];
                        "application/json": components["schemas"]["SlotDetailDto"];
                        "text/json": components["schemas"]["SlotDetailDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/slots/{id}/assign": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["AssignSlotRequest"];
                    "text/json": components["schemas"]["AssignSlotRequest"];
                    "application/*+json": components["schemas"]["AssignSlotRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SlotDetailDto"];
                        "application/json": components["schemas"]["SlotDetailDto"];
                        "text/json": components["schemas"]["SlotDetailDto"];
                    };
                };
            };
        };
        delete: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SlotDetailDto"];
                        "application/json": components["schemas"]["SlotDetailDto"];
                        "text/json": components["schemas"]["SlotDetailDto"];
                    };
                };
            };
        };
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/agents": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["AgentStatusDto"][];
                        "application/json": components["schemas"]["AgentStatusDto"][];
                        "text/json": components["schemas"]["AgentStatusDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/violations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                    status?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ViolationDto"][];
                        "application/json": components["schemas"]["ViolationDto"][];
                        "text/json": components["schemas"]["ViolationDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operator/violations/{id}/resolve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["ResolveViolationRequest"];
                    "text/json": components["schemas"]["ResolveViolationRequest"];
                    "application/*+json": components["schemas"]["ResolveViolationRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ViolationDto"];
                        "application/json": components["schemas"]["ViolationDto"];
                        "text/json": components["schemas"]["ViolationDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/lots": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["LotSummaryDto"][];
                        "application/json": components["schemas"]["LotSummaryDto"][];
                        "text/json": components["schemas"]["LotSummaryDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/lots/{code}/layout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    code: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["LotLayoutDto"];
                        "application/json": components["schemas"]["LotLayoutDto"];
                        "text/json": components["schemas"]["LotLayoutDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SummaryDto"];
                        "application/json": components["schemas"]["SummaryDto"];
                        "text/json": components["schemas"]["SummaryDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/zones": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ZoneDto"][];
                        "application/json": components["schemas"]["ZoneDto"][];
                        "text/json": components["schemas"]["ZoneDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/slots": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SlotDto"][];
                        "application/json": components["schemas"]["SlotDto"][];
                        "text/json": components["schemas"]["SlotDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/recommendation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lot?: string;
                    disabled?: boolean;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["RecommendationDto"];
                        "application/json": components["schemas"]["RecommendationDto"];
                        "text/json": components["schemas"]["RecommendationDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/locate/{plate}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    plate: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["LocateDto"];
                        "application/json": components["schemas"]["LocateDto"];
                        "text/json": components["schemas"]["LocateDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/tariffs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["TariffDto"][];
                        "application/json": components["schemas"]["TariffDto"][];
                        "text/json": components["schemas"]["TariffDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/fee-rules": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["FeeRulesDto"];
                        "application/json": components["schemas"]["FeeRulesDto"];
                        "text/json": components["schemas"]["FeeRulesDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/lots/{code}/forecast": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    minutes?: number;
                };
                header?: never;
                path: {
                    code: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ForecastDto"];
                        "application/json": components["schemas"]["ForecastDto"];
                        "text/json": components["schemas"]["ForecastDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/parking/forecast": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    minutes?: number;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ForecastDto"][];
                        "application/json": components["schemas"]["ForecastDto"][];
                        "text/json": components["schemas"]["ForecastDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/payments/quote/{plate}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    plate: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["PaymentQuoteDto"];
                        "application/json": components["schemas"]["PaymentQuoteDto"];
                        "text/json": components["schemas"]["PaymentQuoteDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/payments/pay": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["PayRequest"];
                    "text/json": components["schemas"]["PayRequest"];
                    "application/*+json": components["schemas"]["PayRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["PaymentResultDto"];
                        "application/json": components["schemas"]["PaymentResultDto"];
                        "text/json": components["schemas"]["PaymentResultDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/permits/my": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["DisabledPermitDto"][];
                        "application/json": components["schemas"]["DisabledPermitDto"][];
                        "text/json": components["schemas"]["DisabledPermitDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/permits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["CreatePermitRequest"];
                    "text/json": components["schemas"]["CreatePermitRequest"];
                    "application/*+json": components["schemas"]["CreatePermitRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["DisabledPermitDto"];
                        "application/json": components["schemas"]["DisabledPermitDto"];
                        "text/json": components["schemas"]["DisabledPermitDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/permits/check/{plate}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    plate: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["PermitCheckDto"];
                        "application/json": components["schemas"]["PermitCheckDto"];
                        "text/json": components["schemas"]["PermitCheckDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/privacy/requests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["CreatePrivacyRequest"];
                    "text/json": components["schemas"]["CreatePrivacyRequest"];
                    "application/*+json": components["schemas"]["CreatePrivacyRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["PrivacyRequestDto"];
                        "application/json": components["schemas"]["PrivacyRequestDto"];
                        "text/json": components["schemas"]["PrivacyRequestDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/reports/occupancy": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    from?: string;
                    to?: string;
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["OccupancyReportDto"];
                        "application/json": components["schemas"]["OccupancyReportDto"];
                        "text/json": components["schemas"]["OccupancyReportDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/reports/revenue": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    from?: string;
                    to?: string;
                    groupBy?: string;
                    lot?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["RevenueReportDto"];
                        "application/json": components["schemas"]["RevenueReportDto"];
                        "text/json": components["schemas"]["RevenueReportDto"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations/my": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ReservationDto"][];
                        "application/json": components["schemas"]["ReservationDto"][];
                        "text/json": components["schemas"]["ReservationDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations/quote": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["ReservationQuoteRequest"];
                    "text/json": components["schemas"]["ReservationQuoteRequest"];
                    "application/*+json": components["schemas"]["ReservationQuoteRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ReservationQuoteDto"];
                        "application/json": components["schemas"]["ReservationQuoteDto"];
                        "text/json": components["schemas"]["ReservationQuoteDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations/slots": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    lotCode?: string;
                    zoneCode?: string;
                    slotType?: components["schemas"]["SlotType"];
                    startTime?: string;
                    endTime?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ReservationSlotOptionDto"][];
                        "application/json": components["schemas"]["ReservationSlotOptionDto"][];
                        "text/json": components["schemas"]["ReservationSlotOptionDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["CreateReservationRequest"];
                    "text/json": components["schemas"]["CreateReservationRequest"];
                    "application/*+json": components["schemas"]["CreateReservationRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ReservationDto"];
                        "application/json": components["schemas"]["ReservationDto"];
                        "text/json": components["schemas"]["ReservationDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["ReservationDto"];
                        "application/json": components["schemas"]["ReservationDto"];
                        "text/json": components["schemas"]["ReservationDto"];
                    };
                };
            };
        };
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/sessions/my": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SessionDto"][];
                        "application/json": components["schemas"]["SessionDto"][];
                        "text/json": components["schemas"]["SessionDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/subscriptions/plans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SubscriptionPlanDto"][];
                        "application/json": components["schemas"]["SubscriptionPlanDto"][];
                        "text/json": components["schemas"]["SubscriptionPlanDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/subscriptions/my": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SubscriptionDto"][];
                        "application/json": components["schemas"]["SubscriptionDto"][];
                        "text/json": components["schemas"]["SubscriptionDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/subscriptions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["CreateSubscriptionRequest"];
                    "text/json": components["schemas"]["CreateSubscriptionRequest"];
                    "application/*+json": components["schemas"]["CreateSubscriptionRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SubscriptionDto"];
                        "application/json": components["schemas"]["SubscriptionDto"];
                        "text/json": components["schemas"]["SubscriptionDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/subscriptions/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["SubscriptionDto"];
                        "application/json": components["schemas"]["SubscriptionDto"];
                        "text/json": components["schemas"]["SubscriptionDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/vehicles/my": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["VehicleDto"][];
                        "application/json": components["schemas"]["VehicleDto"][];
                        "text/json": components["schemas"]["VehicleDto"][];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/vehicles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["CreateVehicleRequest"];
                    "text/json": components["schemas"]["CreateVehicleRequest"];
                    "application/*+json": components["schemas"]["CreateVehicleRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["VehicleDto"];
                        "application/json": components["schemas"]["VehicleDto"];
                        "text/json": components["schemas"]["VehicleDto"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/vehicles/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: number;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/vision/plate-events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["PlateEventRequest"];
                    "text/json": components["schemas"]["PlateEventRequest"];
                    "application/*+json": components["schemas"]["PlateEventRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "text/plain": components["schemas"]["GateDecisionResponse"];
                        "application/json": components["schemas"]["GateDecisionResponse"];
                        "text/json": components["schemas"]["GateDecisionResponse"];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/vision/occupancy": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["OccupancyRequest"];
                    "text/json": components["schemas"]["OccupancyRequest"];
                    "application/*+json": components["schemas"]["OccupancyRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/vision/heartbeat": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": components["schemas"]["HeartbeatRequest"];
                    "text/json": components["schemas"]["HeartbeatRequest"];
                    "application/*+json": components["schemas"]["HeartbeatRequest"];
                };
            };
            responses: {
                /** @description OK */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        AbandonedSessionDto: {
            /** Format: int32 */
            id?: number;
            plate?: string | null;
            lotCode?: string | null;
            lotName?: string | null;
            zoneCode?: string | null;
            /** Format: date-time */
            entryTime?: string;
            /** Format: date-time */
            exitTime?: string | null;
            /** Format: int32 */
            durationMinutes?: number;
            /** Format: double */
            fee?: number;
            /** Format: double */
            paidAmount?: number;
            isPaid?: boolean;
            status?: components["schemas"]["SessionStatus"];
            isDisabledPermit?: boolean;
            /** Format: double */
            overdueHours?: number;
        };
        AdminCreatePermitRequest: {
            plate?: string | null;
            holderName?: string | null;
            documentNo?: string | null;
            /** Format: date-time */
            validUntil?: string | null;
        };
        AdminUserDto: {
            /** Format: int32 */
            id?: number;
            fullName?: string | null;
            email?: string | null;
            phone?: string | null;
            role?: components["schemas"]["UserRole"];
            isActive?: boolean;
            /** Format: date-time */
            createdAt?: string;
        };
        AgentHeartbeat: {
            id?: string | null;
            type?: string | null;
            status?: string | null;
            /** Format: double */
            fps?: number | null;
            lastError?: string | null;
            lotCode?: string | null;
            gate?: string | null;
        };
        AgentStatusDto: {
            id?: string | null;
            type?: string | null;
            status?: string | null;
            /** Format: double */
            fps?: number | null;
            lastError?: string | null;
            /** Format: date-time */
            lastSeen?: string;
            isOnline?: boolean;
            lotCode?: string | null;
            gate?: string | null;
        };
        AssignSlotRequest: {
            plate?: string | null;
        };
        AuditLogDto: {
            /** Format: int32 */
            id?: number;
            userEmail?: string | null;
            action?: string | null;
            details?: string | null;
            ipAddress?: string | null;
            /** Format: date-time */
            createdAt?: string;
        };
        CardDto: {
            holderName?: string | null;
            number?: string | null;
            expireMonth?: string | null;
            expireYear?: string | null;
            cvc?: string | null;
        };
        CreatePermitRequest: {
            plate?: string | null;
            holderName?: string | null;
            documentNo?: string | null;
        };
        CreatePrivacyRequest: {
            fullName?: string | null;
            email?: string | null;
            plate?: string | null;
            type?: components["schemas"]["PrivacyRequestType"];
            message?: string | null;
        };
        CreateReservationRequest: {
            plate?: string | null;
            lotCode?: string | null;
            zoneCode?: string | null;
            slotType?: components["schemas"]["SlotType"];
            /** Format: date-time */
            startTime?: string;
            /** Format: date-time */
            endTime?: string;
            slotCode?: string | null;
        };
        CreateSubscriptionRequest: {
            plate?: string | null;
            lotCode?: string | null;
            plan?: components["schemas"]["SubscriptionPlan"];
            holderName?: string | null;
            phone?: string | null;
            /** Format: date-time */
            startDate?: string | null;
        };
        CreateUserRequest: {
            fullName?: string | null;
            email?: string | null;
            phone?: string | null;
            password?: string | null;
            role?: components["schemas"]["UserRole"];
        };
        CreateVehicleRequest: {
            plate?: string | null;
            nickname?: string | null;
        };
        DailyOccupancyDto: {
            date?: string | null;
            /** Format: int32 */
            entries?: number;
            /** Format: double */
            averageDurationMinutes?: number;
            /** Format: int32 */
            peakHour?: number | null;
        };
        DemoDataResultDto: {
            /** Format: int32 */
            sessions?: number;
            /** Format: int32 */
            payments?: number;
            /** Format: int32 */
            activeSessions?: number;
            /** Format: int32 */
            abandonedSessions?: number;
            message?: string | null;
        };
        DisabledPermitDto: {
            /** Format: int32 */
            id?: number;
            plate?: string | null;
            holderName?: string | null;
            /** Format: int32 */
            userId?: number | null;
            userEmail?: string | null;
            documentNo?: string | null;
            status?: components["schemas"]["PermitStatus"];
            /** Format: date-time */
            validUntil?: string | null;
            note?: string | null;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            reviewedAt?: string | null;
            reviewedBy?: string | null;
            isValid?: boolean;
        };
        DpPublishResultDto: {
            /** Format: int32 */
            publishedDays?: number;
            dates?: string[] | null;
            message?: string | null;
        };
        FeeRulesDto: {
            /** Format: int32 */
            freeMinutes?: number;
            /** Format: int32 */
            gracePeriodMinutes?: number;
            /** Format: double */
            dailyMaxFee?: number;
        };
        FloorDto: {
            /** Format: int32 */
            floor?: number;
            name?: string | null;
        };
        ForecastDto: {
            lotCode?: string | null;
            lotName?: string | null;
            /** Format: int32 */
            minutes?: number;
            /** Format: date-time */
            targetTime?: string;
            /** Format: int32 */
            capacity?: number;
            /** Format: int32 */
            currentOccupied?: number;
            /** Format: int32 */
            currentFree?: number;
            /** Format: int32 */
            predictedFree?: number;
            /** Format: int32 */
            predictedFreeLow?: number;
            /** Format: int32 */
            predictedFreeHigh?: number;
            /** Format: double */
            predictedOccupancyRate?: number;
            method?: string | null;
            serviceAvailable?: boolean;
            isSampleData?: boolean;
            isSyntheticModel?: boolean;
            extrapolated?: boolean;
            modelVersion?: string | null;
            dataSource?: string | null;
            /** Format: double */
            estimatedFee1h?: number;
            note?: string | null;
        };
        /** @enum {string} */
        GateDecision: "Allowed" | "Denied" | "PendingReview";
        GateDecisionResponse: {
            /** Format: int32 */
            eventId?: number;
            decision?: components["schemas"]["GateDecision"];
            message?: string | null;
            /** Format: int32 */
            sessionId?: number | null;
            suggestedZone?: string | null;
            /** Format: double */
            fee?: number;
            suggestedSlot?: string | null;
            isDisabledPermit?: boolean;
            lotCode?: string | null;
            slotType?: components["schemas"]["SlotType"];
        };
        GateEventDto: {
            /** Format: int32 */
            id?: number;
            cameraId?: string | null;
            gate?: components["schemas"]["GateType"];
            plate?: string | null;
            /** Format: double */
            confidence?: number;
            decision?: components["schemas"]["GateDecision"];
            message?: string | null;
            isManual?: boolean;
            /** Format: date-time */
            createdAt?: string;
            lotCode?: string | null;
            isDisabledPermit?: boolean;
            zoneCode?: string | null;
        };
        /** @enum {string} */
        GateType: "Entry" | "Exit";
        GuidanceRequest: {
            chosenLotCode?: string | null;
            nearestLotCode?: string | null;
            /** Format: int32 */
            nearestPredictedFree?: number | null;
            /** Format: int32 */
            chosenPredictedFree?: number | null;
            /** Format: double */
            chosenDistanceMeters?: number | null;
            /** Format: double */
            nearestDistanceMeters?: number | null;
            /** Format: int32 */
            etaMinutes?: number | null;
            method?: string | null;
        };
        GuidanceResultDto: {
            recorded?: boolean;
            redirected?: boolean;
        };
        HeartbeatRequest: {
            agents?: components["schemas"]["AgentHeartbeat"][] | null;
        };
        HourlyOccupancyDto: {
            /** Format: int32 */
            hour?: number;
            /** Format: int32 */
            entries?: number;
            /** Format: double */
            averageOccupancyRate?: number;
        };
        ImpactAssumptionsDto: {
            /** Format: double */
            avoidedSearchMinutes?: number;
            /** Format: double */
            cruisingSpeedKmh?: number;
            /** Format: double */
            avoidedSearchKmPerTrip?: number;
            /** Format: double */
            emissionGramsPerKm?: number;
            /** Format: double */
            co2KgPerLiter?: number;
            /** Format: int32 */
            fullThresholdFree?: number;
            sources?: string[] | null;
        };
        ImpactDailyDto: {
            date?: string | null;
            /** Format: int32 */
            guidedTrips?: number;
            /** Format: int32 */
            redirectedTrips?: number;
            /** Format: double */
            netKm?: number;
            /** Format: double */
            co2Kg?: number;
        };
        ImpactLotDto: {
            lotCode?: string | null;
            lotName?: string | null;
            /** Format: int32 */
            redirectedTo?: number;
            /** Format: int32 */
            redirectedFrom?: number;
        };
        ImpactSummaryDto: {
            /** Format: int32 */
            days?: number;
            /** Format: date-time */
            from?: string;
            /** Format: date-time */
            to?: string;
            /** Format: int32 */
            guidedTrips?: number;
            /** Format: int32 */
            redirectedTrips?: number;
            /** Format: double */
            detourKm?: number;
            /** Format: double */
            avoidedSearchKm?: number;
            /** Format: double */
            netKm?: number;
            /** Format: double */
            co2Kg?: number;
            /** Format: double */
            fuelLiters?: number;
            /** Format: double */
            searchMinutesAvoided?: number;
            hasSampleData?: boolean;
            hasRealData?: boolean;
            assumptions?: components["schemas"]["ImpactAssumptionsDto"];
            daily?: components["schemas"]["ImpactDailyDto"][] | null;
            byLot?: components["schemas"]["ImpactLotDto"][] | null;
            note?: string | null;
        };
        LayoutZoneDto: {
            /** Format: int32 */
            id?: number;
            code?: string | null;
            name?: string | null;
            /** Format: int32 */
            floor?: number;
        };
        LegacyMigrationResultDto: {
            /** Format: int32 */
            tokenizedPlates?: number;
            /** Format: int32 */
            maskedAuditLogs?: number;
            message?: string | null;
        };
        LocateDto: {
            plate?: string | null;
            zoneCode?: string | null;
            zoneName?: string | null;
            /** Format: int32 */
            floor?: number | null;
            /** Format: date-time */
            entryTime?: string;
            /** Format: int32 */
            durationMinutes?: number;
            /** Format: double */
            currentFee?: number;
            isPaid?: boolean;
            lotCode?: string | null;
            lotName?: string | null;
            slotCode?: string | null;
            isSubscriber?: boolean;
        };
        LoginResponse: {
            token?: string | null;
            user?: components["schemas"]["UserDto"];
        };
        LotLayoutDto: {
            lot?: components["schemas"]["ParkingLotDto"];
            zones?: components["schemas"]["LayoutZoneDto"][] | null;
            slots?: components["schemas"]["SlotDto"][] | null;
        };
        LotOutlookDto: {
            lotCode?: string | null;
            lotName?: string | null;
            /** Format: int32 */
            capacity?: number;
            /** Format: date-time */
            generatedAt?: string;
            history?: components["schemas"]["OutlookPointDto"][] | null;
            forecast?: components["schemas"]["OutlookForecastPointDto"][] | null;
            typicalProfile?: components["schemas"]["TypicalHourDto"][] | null;
            method?: string | null;
            serviceAvailable?: boolean;
            isSampleData?: boolean;
            isSyntheticModel?: boolean;
            dataSource?: string | null;
        };
        LotSummaryDto: {
            /** Format: int32 */
            id?: number;
            code?: string | null;
            name?: string | null;
            address?: string | null;
            description?: string | null;
            floors?: components["schemas"]["FloorDto"][] | null;
            /** Format: int32 */
            totalSlots?: number;
            /** Format: int32 */
            freeSlots?: number;
            /** Format: int32 */
            disabledTotal?: number;
            /** Format: int32 */
            disabledFree?: number;
            /** Format: double */
            occupancyRate?: number;
            isActive?: boolean;
            /** Format: int32 */
            mapWidth?: number;
            /** Format: int32 */
            mapHeight?: number;
            /** Format: double */
            latitude?: number | null;
            /** Format: double */
            longitude?: number | null;
            /** Format: int32 */
            evTotal?: number;
            /** Format: int32 */
            evFree?: number;
            /** Format: int32 */
            evRequired?: number;
        };
        ManualPlateRequest: {
            plate?: string | null;
            lotCode?: string | null;
        };
        MapDecorDto: {
            type?: string | null;
            /** Format: int32 */
            x?: number;
            /** Format: int32 */
            y?: number;
            /** Format: int32 */
            w?: number;
            /** Format: int32 */
            h?: number;
            text?: string | null;
            /** Format: int32 */
            floor?: number | null;
        };
        OccupancyReportDto: {
            /** Format: date-time */
            from?: string;
            /** Format: date-time */
            to?: string;
            /** Format: int32 */
            totalEntries?: number;
            /** Format: double */
            averageDurationMinutes?: number;
            hourly?: components["schemas"]["HourlyOccupancyDto"][] | null;
            daily?: components["schemas"]["DailyOccupancyDto"][] | null;
        };
        OccupancyRequest: {
            cameraId?: string | null;
            /** Format: date-time */
            timestamp?: string | null;
            slots?: components["schemas"]["OccupancySlotRequest"][] | null;
            lotCode?: string | null;
        };
        OccupancySlotRequest: {
            code?: string | null;
            occupied?: boolean;
            /** Format: double */
            confidence?: number | null;
        };
        OpenHourlyEntriesDto: {
            lotCode?: string | null;
            date?: string | null;
            counts?: number[] | null;
            noisyCounts?: number[] | null;
            /** Format: int32 */
            total?: number;
            /** Format: int64 */
            noisyTotal?: number;
            /** Format: double */
            epsilon?: number;
            /** Format: int32 */
            contributionBound?: number;
            /** Format: double */
            noiseScale?: number;
            /** Format: double */
            expectedAbsoluteErrorPerHour?: number;
            /** Format: date-time */
            publishedAt?: string;
        };
        OpenHourlyEntriesResponse: {
            protectedUnit?: string | null;
            mechanism?: string | null;
            note?: string | null;
            from?: string | null;
            to?: string | null;
            items?: components["schemas"]["OpenHourlyEntriesDto"][] | null;
        };
        OpenLotOccupancyDto: {
            lotCode?: string | null;
            name?: string | null;
            /** Format: int32 */
            capacity?: number;
            /** Format: int32 */
            occupied?: number;
            /** Format: int32 */
            free?: number;
            /** Format: double */
            occupancyRate?: number;
            /** Format: double */
            latitude?: number | null;
            /** Format: double */
            longitude?: number | null;
            /** Format: int32 */
            evTotal?: number;
            /** Format: int32 */
            evFree?: number;
        };
        OpenOccupancyResponse: {
            /** Format: date-time */
            generatedAt?: string;
            note?: string | null;
            lots?: components["schemas"]["OpenLotOccupancyDto"][] | null;
        };
        OutlookForecastPointDto: {
            /** Format: int32 */
            minutes?: number;
            /** Format: date-time */
            time?: string;
            /** Format: double */
            occupancyRate?: number;
            /** Format: double */
            lowerRate?: number;
            /** Format: double */
            upperRate?: number;
            /** Format: int32 */
            predictedFree?: number;
        };
        OutlookPointDto: {
            /** Format: date-time */
            time?: string;
            /** Format: double */
            occupancyRate?: number;
            /** Format: int32 */
            occupied?: number;
            /** Format: int32 */
            free?: number;
        };
        ParkingLotDto: {
            /** Format: int32 */
            id?: number;
            code?: string | null;
            name?: string | null;
            address?: string | null;
            description?: string | null;
            /** Format: int32 */
            mapWidth?: number;
            /** Format: int32 */
            mapHeight?: number;
            floors?: components["schemas"]["FloorDto"][] | null;
            decor?: components["schemas"]["MapDecorDto"][] | null;
            isActive?: boolean;
            /** Format: double */
            latitude?: number | null;
            /** Format: double */
            longitude?: number | null;
        };
        PayRequest: {
            /** Format: int32 */
            sessionId?: number | null;
            /** Format: int32 */
            reservationId?: number | null;
            card?: components["schemas"]["CardDto"];
            /** Format: int32 */
            subscriptionId?: number | null;
        };
        /** @enum {string} */
        PaymentMethod: "Card" | "Cash";
        PaymentQuoteDto: {
            /** Format: int32 */
            sessionId?: number;
            plate?: string | null;
            /** Format: date-time */
            entryTime?: string;
            /** Format: int32 */
            durationMinutes?: number;
            /** Format: double */
            amount?: number;
            isPaid?: boolean;
            isSubscriber?: boolean;
        };
        PaymentResultDto: {
            /** Format: int32 */
            paymentId?: number;
            status?: components["schemas"]["PaymentStatus"];
            /** Format: double */
            amount?: number;
            message?: string | null;
            transactionId?: string | null;
        };
        /** @enum {string} */
        PaymentStatus: "Success" | "Failed" | "Refunded";
        PermitCheckDto: {
            plate?: string | null;
            valid?: boolean;
            permit?: components["schemas"]["DisabledPermitDto"];
        };
        /** @enum {string} */
        PermitStatus: "Pending" | "Approved" | "Rejected" | "Revoked";
        PlateEventRequest: {
            cameraId?: string | null;
            gate?: components["schemas"]["GateType"];
            plate?: string | null;
            /** Format: double */
            confidence?: number;
            formatValid?: boolean;
            /** Format: date-time */
            timestamp?: string | null;
            imageBase64?: string | null;
            lotCode?: string | null;
        };
        PrivacyRequestDto: {
            /** Format: int32 */
            id?: number;
            fullName?: string | null;
            email?: string | null;
            plate?: string | null;
            type?: components["schemas"]["PrivacyRequestType"];
            message?: string | null;
            status?: components["schemas"]["PrivacyRequestStatus"];
            note?: string | null;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            resolvedAt?: string | null;
        };
        /** @enum {string} */
        PrivacyRequestStatus: "Open" | "Resolved" | "Rejected";
        /** @enum {string} */
        PrivacyRequestType: "Delete" | "Objection" | "Info";
        PrivacyStatusDto: {
            anonymizationMode?: string | null;
            hmacKeyConfigured?: boolean;
            hmacKeyEphemeral?: boolean;
            /** Format: int32 */
            legacyHashRecords?: number;
            /** Format: int32 */
            hmacRecords?: number;
            /** Format: int32 */
            tokenRecords?: number;
            dpEnabled?: boolean;
            /** Format: double */
            dpEpsilon?: number;
            /** Format: int32 */
            dpContributionBound?: number;
            /** Format: double */
            dpNoiseScale?: number;
            /** Format: double */
            dpExpectedAbsoluteErrorPerHour?: number;
            /** Format: int32 */
            dpPublishedDays?: number;
            dpLastPublishedDate?: string | null;
            dpProtectedUnit?: string | null;
            dpMechanism?: string | null;
        };
        RecommendationDto: {
            lotCode?: string | null;
            zoneCode?: string | null;
            zoneName?: string | null;
            /** Format: int32 */
            floor?: number | null;
            /** Format: int32 */
            freeSlots?: number;
            slotCode?: string | null;
            slotType?: components["schemas"]["SlotType"];
        };
        RefreshSessionRequest: {
            refreshToken?: string | null;
        };
        RefreshableLoginResponse: {
            token?: string | null;
            user?: components["schemas"]["UserDto"];
            refreshToken?: string | null;
            /** Format: date-time */
            accessTokenExpiresAt?: string;
            /** Format: date-time */
            refreshTokenExpiresAt?: string;
        };
        RegisterRequest: {
            fullName?: string | null;
            email?: string | null;
            phone?: string | null;
            password?: string | null;
            kvkkAccepted?: boolean;
            marketingConsent?: boolean;
        };
        ReservationDto: {
            /** Format: int32 */
            id?: number;
            plate?: string | null;
            lotCode?: string | null;
            lotName?: string | null;
            zoneCode?: string | null;
            zoneName?: string | null;
            slotType?: components["schemas"]["SlotType"];
            /** Format: date-time */
            startTime?: string;
            /** Format: date-time */
            endTime?: string;
            /** Format: double */
            amount?: number;
            status?: components["schemas"]["ReservationStatus"];
            /** Format: date-time */
            createdAt?: string;
            slotCode?: string | null;
            slotChosen?: boolean;
            /** Format: double */
            slotSelectionFee?: number;
            /** Format: date-time */
            paidAt?: string | null;
            /** Format: date-time */
            refundedAt?: string | null;
        };
        ReservationQuoteDto: {
            /** Format: double */
            amount?: number;
            available?: boolean;
            message?: string | null;
            /** Format: double */
            baseAmount?: number;
            /** Format: double */
            slotFee?: number;
            /** Format: double */
            selectionFee?: number;
            slotCode?: string | null;
        };
        ReservationQuoteRequest: {
            lotCode?: string | null;
            zoneCode?: string | null;
            slotType?: components["schemas"]["SlotType"];
            /** Format: date-time */
            startTime?: string;
            /** Format: date-time */
            endTime?: string;
            slotCode?: string | null;
        };
        ReservationSlotOptionDto: {
            /** Format: int32 */
            id?: number;
            code?: string | null;
            type?: components["schemas"]["SlotType"];
            available?: boolean;
            reason?: string | null;
            hasCharger?: boolean;
        };
        /** @enum {string} */
        ReservationStatus: "PendingPayment" | "Confirmed" | "CheckedIn" | "Completed" | "Cancelled" | "Expired";
        ResolveReviewRequest: {
            correctedPlate?: string | null;
            approve?: boolean;
        };
        ResolveViolationRequest: {
            status?: components["schemas"]["ViolationStatus"];
            note?: string | null;
        };
        RevenueByMethodDto: {
            method?: components["schemas"]["PaymentMethod"];
            /** Format: double */
            amount?: number;
        };
        RevenueReportDto: {
            /** Format: date-time */
            from?: string;
            /** Format: date-time */
            to?: string;
            /** Format: double */
            total?: number;
            /** Format: int32 */
            count?: number;
            /** Format: double */
            averagePerSession?: number;
            series?: components["schemas"]["RevenueSeriesDto"][] | null;
            byMethod?: components["schemas"]["RevenueByMethodDto"][] | null;
        };
        RevenueSeriesDto: {
            period?: string | null;
            /** Format: double */
            amount?: number;
            /** Format: int32 */
            count?: number;
        };
        ReviewItemDto: {
            /** Format: int32 */
            id?: number;
            /** Format: int32 */
            gateEventId?: number;
            cameraId?: string | null;
            gate?: components["schemas"]["GateType"];
            plateRead?: string | null;
            /** Format: double */
            confidence?: number;
            imageBase64?: string | null;
            /** Format: date-time */
            createdAt?: string;
            lotCode?: string | null;
        };
        SessionDto: {
            /** Format: int32 */
            id?: number;
            plate?: string | null;
            lotCode?: string | null;
            lotName?: string | null;
            zoneCode?: string | null;
            /** Format: date-time */
            entryTime?: string;
            /** Format: date-time */
            exitTime?: string | null;
            /** Format: int32 */
            durationMinutes?: number;
            /** Format: double */
            fee?: number;
            /** Format: double */
            paidAmount?: number;
            isPaid?: boolean;
            status?: components["schemas"]["SessionStatus"];
            isDisabledPermit?: boolean;
            slotCode?: string | null;
            isSubscriber?: boolean;
        };
        SessionLoginRequest: {
            email?: string | null;
            password?: string | null;
            useRefreshToken?: boolean;
        };
        /** @enum {string} */
        SessionStatus: "Active" | "Completed";
        SettingsDto: {
            /** Format: double */
            confidenceThreshold?: number;
            /** Format: int32 */
            abandonedThresholdHours?: number;
            /** Format: int32 */
            gracePeriodMinutes?: number;
            /** Format: int32 */
            freeMinutes?: number;
            /** Format: double */
            dailyMaxFee?: number;
            /** Format: double */
            reservationHourlyPrice?: number;
            /** Format: int32 */
            dataRetentionDays?: number;
            /** Format: double */
            reservationSlotSelectionFee?: number;
        };
        SlotDetailDto: {
            /** Format: int32 */
            id?: number;
            code?: string | null;
            lotCode?: string | null;
            zoneCode?: string | null;
            zoneName?: string | null;
            /** Format: int32 */
            floor?: number;
            type?: components["schemas"]["SlotType"];
            isOccupied?: boolean;
            isReserved?: boolean;
            hasViolation?: boolean;
            isActive?: boolean;
            /** Format: date-time */
            updatedAt?: string;
            /** Format: int32 */
            sessionId?: number | null;
            plate?: string | null;
            /** Format: date-time */
            entryTime?: string | null;
            isDisabledPermit?: boolean | null;
            hasCharger?: boolean;
            reservedPlate?: string | null;
            /** Format: date-time */
            reservedFrom?: string | null;
            /** Format: date-time */
            reservedUntil?: string | null;
        };
        SlotDto: {
            /** Format: int32 */
            id?: number;
            code?: string | null;
            lotCode?: string | null;
            zoneCode?: string | null;
            /** Format: int32 */
            floor?: number;
            type?: components["schemas"]["SlotType"];
            isOccupied?: boolean;
            isReserved?: boolean;
            hasViolation?: boolean;
            isActive?: boolean;
            /** Format: date-time */
            updatedAt?: string;
            /** Format: int32 */
            mapX?: number;
            /** Format: int32 */
            mapY?: number;
            /** Format: int32 */
            mapW?: number;
            /** Format: int32 */
            mapH?: number;
            hasCharger?: boolean;
        };
        SlotOverrideRequest: {
            occupied?: boolean;
        };
        /** @enum {string} */
        SlotType: "Standard" | "Disabled";
        SubscriptionDto: {
            /** Format: int32 */
            id?: number;
            plate?: string | null;
            holderName?: string | null;
            phone?: string | null;
            /** Format: int32 */
            userId?: number | null;
            userEmail?: string | null;
            lotCode?: string | null;
            lotName?: string | null;
            plan?: components["schemas"]["SubscriptionPlan"];
            /** Format: double */
            price?: number;
            status?: components["schemas"]["SubscriptionStatus"];
            /** Format: date-time */
            startDate?: string;
            /** Format: date-time */
            endDate?: string | null;
            note?: string | null;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            reviewedAt?: string | null;
            reviewedBy?: string | null;
            isCurrent?: boolean;
            isExpired?: boolean;
            /** Format: date-time */
            paidAt?: string | null;
            awaitingPayment?: boolean;
        };
        /** @enum {string} */
        SubscriptionPlan: "Monthly" | "Yearly";
        SubscriptionPlanDto: {
            plan?: components["schemas"]["SubscriptionPlan"];
            name?: string | null;
            /** Format: int32 */
            months?: number;
            /** Format: double */
            price?: number;
            /** Format: double */
            monthlyEquivalent?: number;
            /** Format: int32 */
            savingPercent?: number;
        };
        SubscriptionReportDto: {
            /** Format: int32 */
            year?: number;
            /** Format: int32 */
            newMonthly?: number;
            /** Format: int32 */
            newYearly?: number;
            /** Format: double */
            revenue?: number;
            /** Format: int32 */
            activeNow?: number;
            /** Format: int32 */
            activeMonthly?: number;
            /** Format: int32 */
            activeYearly?: number;
            /** Format: int32 */
            pending?: number;
            /** Format: int32 */
            expiringSoon?: number;
            months?: components["schemas"]["SubscriptionReportMonthDto"][] | null;
        };
        SubscriptionReportMonthDto: {
            /** Format: int32 */
            month?: number;
            /** Format: int32 */
            newMonthly?: number;
            /** Format: int32 */
            newYearly?: number;
            /** Format: double */
            revenue?: number;
        };
        /** @enum {string} */
        SubscriptionStatus: "Pending" | "Active" | "Rejected" | "Cancelled";
        SummaryDto: {
            lotCode?: string | null;
            /** Format: int32 */
            total?: number;
            /** Format: int32 */
            occupied?: number;
            /** Format: int32 */
            free?: number;
            /** Format: int32 */
            reserved?: number;
            /** Format: double */
            occupancyRate?: number;
            /** Format: int32 */
            disabledTotal?: number;
            /** Format: int32 */
            disabledOccupied?: number;
            /** Format: int32 */
            disabledFree?: number;
            /** Format: int32 */
            evTotal?: number;
            /** Format: int32 */
            evFree?: number;
        };
        TariffDto: {
            /** Format: int32 */
            id?: number;
            name?: string | null;
            /** Format: int32 */
            minMinutes?: number;
            /** Format: int32 */
            maxMinutes?: number;
            /** Format: double */
            price?: number;
            isActive?: boolean;
        };
        TariffRequest: {
            name?: string | null;
            /** Format: int32 */
            minMinutes?: number;
            /** Format: int32 */
            maxMinutes?: number;
            /** Format: double */
            price?: number;
            isActive?: boolean | null;
        };
        TypicalHourDto: {
            /** Format: int32 */
            hour?: number;
            /** Format: double */
            weekday?: number | null;
            /** Format: double */
            weekend?: number | null;
        };
        UpdateLotRequest: {
            name?: string | null;
            address?: string | null;
            description?: string | null;
            isActive?: boolean | null;
            /** Format: double */
            latitude?: number | null;
            /** Format: double */
            longitude?: number | null;
        };
        UpdatePermitRequest: {
            status?: components["schemas"]["PermitStatus"];
            /** Format: date-time */
            validUntil?: string | null;
            note?: string | null;
        };
        UpdatePrivacyRequest: {
            status?: components["schemas"]["PrivacyRequestStatus"];
            note?: string | null;
        };
        UpdateSettingsRequest: {
            /** Format: double */
            confidenceThreshold?: number | null;
            /** Format: int32 */
            abandonedThresholdHours?: number | null;
            /** Format: int32 */
            gracePeriodMinutes?: number | null;
            /** Format: int32 */
            freeMinutes?: number | null;
            /** Format: double */
            dailyMaxFee?: number | null;
            /** Format: double */
            reservationHourlyPrice?: number | null;
            /** Format: int32 */
            dataRetentionDays?: number | null;
            /** Format: double */
            reservationSlotSelectionFee?: number | null;
        };
        UpdateSlotRequest: {
            type?: components["schemas"]["SlotType"];
            isActive?: boolean | null;
            hasCharger?: boolean | null;
        };
        UpdateSubscriptionRequest: {
            status?: components["schemas"]["SubscriptionStatus"];
            note?: string | null;
        };
        UpdateUserRequest: {
            fullName?: string | null;
            phone?: string | null;
            role?: components["schemas"]["UserRole"];
            isActive?: boolean | null;
        };
        UserDto: {
            /** Format: int32 */
            id?: number;
            fullName?: string | null;
            email?: string | null;
            phone?: string | null;
            role?: components["schemas"]["UserRole"];
        };
        /** @enum {string} */
        UserRole: "Driver" | "Operator" | "Admin";
        VehicleDto: {
            /** Format: int32 */
            id?: number;
            plate?: string | null;
            nickname?: string | null;
            disabledPermitStatus?: components["schemas"]["PermitStatus"];
            isVerified?: boolean;
        };
        VehicleOwnerDto: {
            /** Format: int32 */
            id?: number;
            plate?: string | null;
            ownerName?: string | null;
            ownerEmail?: string | null;
            /** Format: date-time */
            verifiedAt?: string | null;
            verifiedBy?: string | null;
        };
        ViolationDto: {
            /** Format: int32 */
            id?: number;
            lotCode?: string | null;
            lotName?: string | null;
            slotCode?: string | null;
            zoneCode?: string | null;
            /** Format: int32 */
            floor?: number | null;
            /** Format: date-time */
            detectedAt?: string;
            /** Format: date-time */
            resolvedAt?: string | null;
            status?: components["schemas"]["ViolationStatus"];
            note?: string | null;
            resolvedBy?: string | null;
        };
        /** @enum {string} */
        ViolationStatus: "Open" | "Resolved" | "FalseAlarm";
        ZoneDto: {
            /** Format: int32 */
            id?: number;
            code?: string | null;
            name?: string | null;
            /** Format: int32 */
            floor?: number;
            /** Format: int32 */
            totalSlots?: number;
            /** Format: int32 */
            freeSlots?: number;
            /** Format: int32 */
            disabledTotal?: number;
            /** Format: int32 */
            disabledFree?: number;
            /** Format: int32 */
            evTotal?: number;
            /** Format: int32 */
            evFree?: number;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export type operations = Record<string, never>;
