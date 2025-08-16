export const description = `
# BUFI Bank Motora API

## Overview
The BUFI Bank Motora API provides a comprehensive suite of banking and financial services endpoints. This API enables secure access to banking data, transaction processing, and account management functionality.

## License
This API is licensed under the [BUFI Proprietary API License](https://bu.finance/legal/api-license).

Key points:
- Non-exclusive, non-transferable license
- Rate limits apply (see below)
- Commercial use requires Enterprise subscription
- [View full license terms](https://bu.finance/legal/api-license)
- [Contact sales](https://bu.finance/contact) for Enterprise licensing

## Key Features
- Real-time transaction processing
- Secure account management
- Institution connectivity
- Foreign exchange rates
- Transaction enrichment

## Rate Limits & Tiers

### Standard Tier
- 100 requests per minute
- [View standard tier details](https://bu.finance/pricing)

### Enterprise Tier
- Custom rate limits
- Priority support
- [Contact us for enterprise pricing](https://bu.finance/enterprise)

## Authentication
All API endpoints require Bearer token authentication. [Learn more about authentication](https://bu.finance/docs/auth).

## Support
- [API Documentation](https://bu.finance/docs)
- [Developer Guide](https://bu.finance/docs/guide)
- [Support Portal](https://bu.finance/support)
- Email: api-support@bu.finance

## Changelog
### v1.0.0 (Current)
- Initial release with core banking features
- Transaction processing capabilities
- Account management endpoints
- Institution directory
`;

// You can also export sections separately if needed
export const releaseNotes = `
## Release Notes
### v1.0.0
- Initial public release
- Core banking features implemented
- Basic transaction processing
- Account management
- Institution directory

[View full changelog](https://bu.finance/changelog)
`;

export const authentication = `
## Authentication Guide
All requests must include a valid Bearer token in the Authorization header.
Example: \`Authorization: Bearer your-token-here\`

[View authentication documentation](https://bu.finance/docs/auth)
`;
