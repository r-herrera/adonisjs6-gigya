export interface GigyaConfig {
  /**
   * Gigya API key
   */
  apiKey: string

  /**
   * Gigya data center (e.g., 'us1', 'eu1', 'au1', 'ru1', 'cn1')
   */
  dataCenter: 'us1' | 'eu1' | 'au1' | 'ru1' | 'cn1' | 'il1'

  /**
   * Gigya secret key (for secret-based authentication)
   */
  secret?: string

  /**
   * Legacy secretKey property (for backward compatibility)
   */
  secretKey?: string

  /**
   * User key (for user-based authentication)
   */
  userKey?: string

  /**
   * RSA configuration (for RSA-based authentication)
   */
  rsa?: {
    userKey: string
    privateKey: string
  }

  /**
   * HTTP timeout in milliseconds
   * @default 10000
   */
  timeout?: number

  /**
   * Enable debug mode
   * @default false
   */
  debug?: boolean
}
