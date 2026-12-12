import { FileHelper, T, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

const shape = z.looseObject({
  active_node_alias: z
    .union([z.literal('bitcoin_core'), z.literal('spectrum_node'), z.null()])
    .catch(null),
  spectrum_backend: z
    .union([z.literal('electrs'), z.literal('fulcrum'), z.null()])
    .catch(null),
  bitcoind: z.boolean().catch(false),
  auth: z
    .looseObject({ method: z.string().optional().catch(undefined) })
    .optional()
    .catch(undefined),
})

type Config = z.infer<typeof shape>

const file = FileHelper.json(
  { base: sdk.volumes.main, subpath: '.specter/config.json' },
  shape,
)

export const configJson: Pick<typeof file, 'read'> = file

/** Rejects malformed JSON without replacing Specter's configuration. */
export function updateConfig(
  effects: T.Effects,
  change: (config: Config) => Config | null,
) {
  return file.update(effects, (current) => change(current ?? shape.parse({})))
}

export function passwordOnlyConfig(config: Config): Config {
  return { ...config, auth: { ...config.auth, method: 'passwordonly' } }
}
