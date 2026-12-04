import { Box, Cloud, Flower2, Gamepad2, Moon, Sparkles, Sprout, Star } from 'lucide-react'
import type { Product } from '../data/catalog'

const visuals = {
  dragon: { icon: Sparkles, label: 'dragão mágico', stamp: '01' },
  mushroom: { icon: Flower2, label: 'vaso cogumelo', stamp: '02' },
  controller: { icon: Gamepad2, label: 'suporte gamer', stamp: '03' },
  moon: { icon: Moon, label: 'luminária lunar', stamp: '04' },
  keychain: { icon: Star, label: 'chaveiro personalizado', stamp: '05' },
  dice: { icon: Box, label: 'dados de RPG', stamp: '06' },
  cloud: { icon: Cloud, label: 'porta-trecos nuvem', stamp: '07' },
  rainbow: { icon: Sprout, label: 'vasinho colorido', stamp: '08' },
}

type ProductVisualProps = { product: Product; large?: boolean }

export function ProductVisual({ product, large = false }: ProductVisualProps) {
  const visual = visuals[product.visual as keyof typeof visuals]
  const Icon = visual.icon
  return (
    <div className={`product-visual visual-${product.visual} tone-${product.accent} ${large ? 'visual-large' : ''}`} role="img" aria-label={`Ilustração de ${visual.label}`}>
      <span className="visual-orbit orbit-a" /><span className="visual-orbit orbit-b" />
      <span className="visual-index">OBJ. {visual.stamp}</span>
      <div className="visual-object">
        <Icon className="visual-icon" strokeWidth={1.4} />
        <span className="visual-sparkle sparkle-a">✦</span><span className="visual-sparkle sparkle-b">✳</span>
      </div>
      <span className="visual-caption">STUDIO 3D <i /> ORIGINAL</span>
    </div>
  )
}
