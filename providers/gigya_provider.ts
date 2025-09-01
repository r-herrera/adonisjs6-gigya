import { Gigya } from 'gigya'
import { GigyaConfig } from '../src/types/gigya.js'

declare module '@adonisjs/core/types' {
  interface ContainerBindings {
    gigya: Gigya
  }
}

export default class GigyaProvider {
  constructor(protected app: any) {}

  register() {
    this.app.container.singleton('gigya', () => {
      const { apiKey, dataCenter, userKey, secretKey, rsa, secret } = this.app.config.get(
        'gigya'
      ) as GigyaConfig

      if (rsa) {
        return new Gigya(apiKey, dataCenter, rsa)
      }

      if (userKey) {
        return new Gigya(apiKey, dataCenter, userKey, secretKey)
      }

      return new Gigya(apiKey, dataCenter, secretKey || secret!)
    })
  }
}
