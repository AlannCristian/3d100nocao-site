import { useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Camera, Check, ChevronDown, Heart, Menu, MessageCircle, PackageCheck, Palette, Printer, Quote, Sparkles, X } from 'lucide-react'
import { catalog, categories, type Product } from './data/catalog'
import { BrandLogo } from './components/BrandLogo'
import { ProductVisual } from './components/ProductVisual'
import './App.css'

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const currentYear = new Date().getFullYear()
const whatsappLink = (message: string) => `https://wa.me/?text=${encodeURIComponent(message)}`

function App() {
  const [category, setCategory] = useState('Todos')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [reservationOpen, setReservationOpen] = useState(false)
  const [selectedColor, setSelectedColor] = useState('')
  const [reservationSent, setReservationSent] = useState(false)
  const [quoteSent, setQuoteSent] = useState(false)
  const [reservationMessageUrl, setReservationMessageUrl] = useState('')
  const [quoteMessageUrl, setQuoteMessageUrl] = useState('')
  const filteredProducts = useMemo(
    () => category === 'Todos' ? catalog : catalog.filter((product) => product.category === category),
    [category],
  )

  const openProduct = (product: Product) => {
    setSelectedProduct(product)
    setSelectedColor(product.colors[0])
    setReservationOpen(false)
    setReservationSent(false)
    setReservationMessageUrl('')
  }

  const whatsappUrl = (product: Product) => {
    const message = `Oi! Tenho interesse em ${product.name}, na cor ${selectedColor || product.colors[0]}. Vi por ${money(product.price)}. Podemos conversar?`
    return whatsappLink(message)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand-link" href="#inicio" aria-label="Studio 3D 100 Noção — início" onClick={closeMenu}>
            <BrandLogo />
          </a>
          <button className="mobile-menu-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
            <a href="#inicio" onClick={closeMenu}>Início</a>
            <a href="#catalogo" onClick={closeMenu}>Catálogo</a>
            <a href="#sob-encomenda" onClick={closeMenu}>Sob Encomenda</a>
            <a href="#depoimentos" onClick={closeMenu}>Depoimentos</a>
            <a href="#orcamento" onClick={closeMenu}>Orçamento</a>
            <a className="button button-purple nav-cta" href="#orcamento" onClick={closeMenu}>Pedir orçamento <ArrowUpRight size={16} /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> Ideias fora da caixa. Dentro da impressora.</span>
              <h1>O seu universo<br />em <span>outra dimensão.</span></h1>
              <p className="hero-description">Peças criativas, colecionáveis e presentes personalizados que saem direto da sua imaginação para o mundo real.</p>
              <div className="hero-actions">
                <a className="button button-purple" href="#catalogo">Explorar catálogo <ArrowRight size={17} /></a>
                <a className="button button-quiet" href="#orcamento">Fazer encomenda <ArrowUpRight size={17} /></a>
              </div>
              <div className="hero-proof">
                <div className="avatar-stack" aria-hidden="true"><span>✨</span><span>🎨</span><span>🧡</span></div>
                <div><strong>Feito com carinho, um layer por vez.</strong><small>Criação independente em São Paulo, Brasil</small></div>
              </div>
            </div>
            <div className="hero-art" aria-label="Escultura 3D colorida em formato de personagem original">
              <div className="hero-art-orbit orbit-one" />
              <div className="hero-art-orbit orbit-two" />
              <span className="hero-star star-one">✳</span><span className="hero-star star-two">✦</span>
              <div className="hero-sticker sticker-top">feito em 3D<br /><strong>com afeto!</strong></div>
              <div className="hero-sculpture">
                <div className="sculpture-shadow" />
                <div className="sculpture-head"><span className="sculpture-eye eye-left" /><span className="sculpture-eye eye-right" /><span className="sculpture-smile" /><i className="sculpture-horn horn-left" /><i className="sculpture-horn horn-right" /></div>
                <div className="sculpture-body"><span className="sculpture-belly" /><i className="sculpture-arm arm-left" /><i className="sculpture-arm arm-right" /></div>
                <div className="sculpture-feet"><i /><i /></div>
              </div>
              <div className="hero-product-tag"><span className="tag-sparkle"><Sparkles size={16} /></span><span><strong>Seu próximo favorito</strong><small>feito para ser único</small></span><ArrowUpRight size={17} /></div>
              <div className="hero-sticker sticker-bottom"><span>PLA</span><span>✦</span><span>AMOR</span></div>
            </div>
          </div>
          <div className="hero-bottom"><span>Deslize para descobrir</span><ArrowDown size={16} /><span className="hero-bottom-line" /></div>
        </section>

        <section className="benefit-strip" aria-label="Sobre o estúdio">
          <div><Printer size={21} /><span>Impressão de alta qualidade</span></div><i />
          <div><Palette size={21} /><span>Cores e acabamentos únicos</span></div><i />
          <div><Heart size={20} /><span>Feito à mão, com intenção</span></div><i />
          <div><PackageCheck size={21} /><span>Embalado com carinho</span></div>
        </section>

        <section className="catalog-section section-wrap" id="catalogo">
          <div className="section-heading">
            <div><span className="eyebrow"><span className="eyebrow-dot" /> A vitrine</span><h2>Pequenos objetos,<br /><span>grandes personalidades.</span></h2></div>
            <p>Encontre aquela peça que parece que foi feita pensando em você. Spoiler: pode até ter sido.</p>
          </div>
          <div className="filter-row" role="group" aria-label="Filtrar produtos por categoria">
            {categories.map((item) => <button key={item} className={`filter-chip ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <button className="product-image-button" onClick={() => openProduct(product)} aria-label={`Ver detalhes de ${product.name}`}>
                  <ProductVisual product={product} />
                  <span className={`availability ${product.availability === 'Pronta entrega' ? 'ready' : ''}`}><span />{product.availability}</span>
                  <span className="quick-view">Ver detalhes <ArrowUpRight size={15} /></span>
                </button>
                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <div className="product-title-row"><h3>{product.name}</h3><span>{product.material}</span></div>
                  <p>{product.shortDescription}</p>
                  <div className="product-bottom"><strong>{money(product.price)}</strong><button className="text-link" onClick={() => openProduct(product)}>Encomendar <ArrowRight size={15} /></button></div>
                </div>
              </article>
            ))}
          </div>
          <div className="catalog-note"><Sparkles size={17} /><span>Gostou, mas quer em outra cor? <a href="#orcamento">A gente personaliza para você.</a></span></div>
        </section>

        <section className="custom-section" id="sob-encomenda">
          <div className="custom-inner">
            <div className="custom-art">
              <div className="custom-circle circle-lilac" /><div className="custom-circle circle-mint" />
              <div className="custom-art-card"><span className="custom-art-label">sua ideia<br />ganha forma</span><div className="custom-art-object"><span>✿</span><i /><b /></div><div className="custom-art-caption">IMAGINA <span>·</span> CRIA <span>·</span> IMPRIME</div></div>
              <span className="custom-star">✳</span><span className="custom-dot">✦</span>
            </div>
            <div className="custom-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> Sob encomenda</span>
              <h2>Tem uma ideia<br />meio <span>fora da noção?</span></h2>
              <p>A gente adora! Pode ser um personagem que só existe na sua cabeça, um presente com história ou aquele arquivo STL parado na pasta Downloads.</p>
              <div className="custom-steps">
                <div><span>01</span><div><strong>Conta pra gente</strong><small>Descreva sua ideia, referência ou mande seu arquivo.</small></div></div>
                <div><span>02</span><div><strong>A gente dá forma</strong><small>Combinamos material, cores, tamanho e prazo.</small></div></div>
                <div><span>03</span><div><strong>Sua ideia vira objeto</strong><small>Imprimimos, cuidamos dos detalhes e enviamos.</small></div></div>
              </div>
              <a className="button button-purple" href="#orcamento">Quero tirar uma ideia do papel <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="testimonial-section section-wrap" id="depoimentos">
          <div className="testimonial-heading">
            <div><span className="eyebrow"><span className="eyebrow-dot" /> Recados de quem já recebeu</span><h2>O melhor acabamento<br />é o <span>sorriso no unboxing.</span></h2></div>
            <p>Palavras reais de pessoas que colocaram um pedacinho do nosso estúdio em casa.</p>
          </div>
          <div className="testimonial-grid">
            <article className="testimonial-card"><div className="stars">★★★★★</div><Quote size={22} className="quote-icon" /><p>“O dragão ficou perfeito! A pintura tem uns detalhes minúsculos que eu nem esperava. Já virou o guardião oficial da minha estante.”</p><div className="reviewer"><span className="review-avatar avatar-peach">L</span><div><strong>Lucas M.</strong><small>Comprou o Mini Dragão Guardião</small></div><span className="verified"><Check size={12} /> Compra confirmada</span></div></article>
            <article className="testimonial-card featured-review"><div className="stars">★★★★★</div><Quote size={22} className="quote-icon" /><p>“Atendimento super atencioso do começo ao fim. Pedi o vasinho em outra combinação de cores e ficou ainda mais lindo do que eu tinha imaginado.”</p><div className="reviewer"><span className="review-avatar avatar-mint">C</span><div><strong>Camila R.</strong><small>Comprou o Vaso Cogumelo Mimo</small></div><span className="verified"><Check size={12} /> Compra confirmada</span></div></article>
            <article className="testimonial-card"><div className="stars">★★★★★</div><Quote size={22} className="quote-icon" /><p>“Presente de aniversário personalizado e entregue super bem embalado. Minha amiga reconheceu na hora a referência — missão cumprida!”</p><div className="reviewer"><span className="review-avatar avatar-yellow">B</span><div><strong>Bruna A.</strong><small>Encomenda personalizada</small></div><span className="verified"><Check size={12} /> Compra confirmada</span></div></article>
          </div>
        </section>

        <section className="quote-section" id="orcamento">
          <div className="quote-inner">
            <div className="quote-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> O próximo projeto pode ser seu</span>
              <h2>Vamos dar vida<br />à sua <span>ideia?</span></h2>
              <p>Conta pra gente o que você está imaginando. A gente responde com carinho, sem compromisso e sem cobrar por sonhar alto.</p>
              <div className="quote-perks"><div><Check size={15} /> Orçamento sem compromisso</div><div><Check size={15} /> Ajuda para escolher o material</div><div><Check size={15} /> Seu arquivo STL é bem-vindo</div></div>
              <div className="quote-contact"><MessageCircle size={18} /><span>Prefere conversar?<br /><a href="https://wa.me/?text=Oi%21%20Quero%20conversar%20sobre%20uma%20ideia%20para%20impress%C3%A3o%203D." target="_blank" rel="noreferrer">Chama a gente no WhatsApp <ArrowUpRight size={14} /></a></span></div>
            </div>
            <form className="quote-form" onSubmit={(event) => {
              event.preventDefault()
              const formData = new FormData(event.currentTarget)
              const message = [
                'Oi! Quero pedir um orçamento para uma impressão 3D.',
                `Nome: ${formData.get('name')}`,
                `WhatsApp: ${formData.get('phone')}`,
                `Tipo de pedido: ${formData.get('requestType')}`,
                `Ideia ou link: ${formData.get('description')}`,
                `Prazo: ${formData.get('deadline') || 'A combinar'}`,
              ].join('\n')
              setQuoteMessageUrl(whatsappLink(message))
              setQuoteSent(true)
            }}>
              {quoteSent ? (
                <div className="form-success"><span><Check size={26} /></span><h3>Seu orçamento está pronto!</h3><p>Revise e envie os detalhes pelo WhatsApp para nosso estúdio receber sua ideia.</p><a className="button button-purple" href={quoteMessageUrl} target="_blank" rel="noreferrer">Enviar pelo WhatsApp <ArrowUpRight size={16} /></a><button className="text-link" type="button" onClick={() => setQuoteSent(false)}>Enviar outra ideia <ArrowRight size={15} /></button></div>
              ) : (
                <>
                  <div className="form-heading"><span>01 / 02</span><h3>Conta pra gente.</h3><p>Leva menos de 2 minutos, prometemos.</p></div>
                  <label>Seu nome<input name="name" placeholder="Como podemos te chamar?" required /></label>
                  <div className="form-two-col"><label>WhatsApp<input name="phone" type="tel" placeholder="(11) 99999-9999" required /></label><label>Tipo de pedido<select name="requestType" defaultValue="" required><option value="" disabled>Escolha uma opção</option><option>Peça personalizada</option><option>Tenho um arquivo STL</option><option>Quero uma ideia do catálogo</option><option>Presente especial</option><option>Outro projeto</option></select><ChevronDown size={16} className="select-chevron" /></label></div>
                  <label>Descreva sua ideia ou cole um link<textarea name="description" rows={3} placeholder="Referências, tamanho aproximado, link do arquivo… tudo ajuda!" required /></label>
                  <label>Tem uma data em mente?<input name="deadline" placeholder="Ex.: até 20 de novembro (opcional)" /></label>
                  <button className="button button-purple form-submit" type="submit">Pedir meu orçamento <ArrowRight size={17} /></button>
                  <small className="form-privacy">Os detalhes serão incluídos na mensagem do WhatsApp antes de você enviar.</small>
                </>
              )}
            </form>
          </div>
        </section>

        <section className="closing-note"><span className="closing-spark">✳</span><p>Se você imagina, <strong>a gente imprime em 3D.</strong></p><span className="closing-spark">✳</span></section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand"><BrandLogo /><p>Um estúdio pequeno, um mundo de ideias.<br />Feito com carinho em cada camada.</p><a className="instagram-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Camera size={17} /> @studio3d100nocao <ArrowUpRight size={14} /></a></div>
          <div className="footer-links"><div><strong>Explore</strong><a href="#catalogo">Catálogo</a><a href="#sob-encomenda">Sob encomenda</a><a href="#depoimentos">Depoimentos</a></div><div><strong>Vamos conversar?</strong><a href="#orcamento">Pedir orçamento</a><a href="https://wa.me/?text=Oi%21%20Quero%20conversar%20sobre%20uma%20ideia%20para%20impress%C3%A3o%203D." target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} /></a><a href="mailto:oi@studio3d100nocao.com.br">oi@studio3d100nocao.com.br</a></div></div>
        </div>
        <div className="footer-bottom"><span>© {currentYear} Studio 3D 100 Noção. Feito com <Heart size={13} fill="currentColor" /> e filamento.</span><span>Pequenas ideias, grandes mundos.</span></div>
      </footer>

      {selectedProduct && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null) }}>
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" aria-label="Fechar detalhes" onClick={() => setSelectedProduct(null)}><X size={20} /></button>
            <div className="modal-visual"><ProductVisual product={selectedProduct} /><span className={`availability ${selectedProduct.availability === 'Pronta entrega' ? 'ready' : ''}`}><span />{selectedProduct.availability}</span></div>
            <div className="modal-content">
              {reservationSent ?               <div className="form-success modal-success"><span><Check size={26} /></span><h3>Seu pedido está pronto!</h3><p>Confira os detalhes e envie sua solicitação pelo WhatsApp para confirmar disponibilidade e combinar a entrega.</p><a className="button button-purple" href={reservationMessageUrl} target="_blank" rel="noreferrer">Enviar pelo WhatsApp <ArrowUpRight size={16} /></a><button className="text-link" onClick={() => setSelectedProduct(null)}>Voltar ao catálogo</button></div> : reservationOpen ? (
                <>
                  <button className="back-link" onClick={() => setReservationOpen(false)}>← Voltar aos detalhes</button><span className="eyebrow"><span className="eyebrow-dot" /> Pedido sem compromisso</span><h2 id="modal-title">Quero reservar<br />essa peça!</h2>
                <form className="reservation-form" onSubmit={(event) => {
                  event.preventDefault()
                  const formData = new FormData(event.currentTarget)
                  const message = [
                    'Oi! Quero reservar/encomendar uma peça do Studio 3D 100 Noção.',
                    `Peça: ${selectedProduct.name}`,
                    `Valor: ${money(selectedProduct.price)}`,
                    `Nome: ${formData.get('name')}`,
                    `WhatsApp: ${formData.get('phone')}`,
                    `Cor/acabamento: ${selectedColor}`,
                    `Quantidade: ${formData.get('quantity')}`,
                    `Observações: ${formData.get('notes') || 'Nenhuma'}`,
                  ].join('\n')
                  setReservationMessageUrl(whatsappLink(message))
                  setReservationSent(true)
                }}>
                    <label>Seu nome<input name="name" placeholder="Como podemos te chamar?" required /></label>
                    <label>WhatsApp<input name="phone" type="tel" placeholder="(11) 99999-9999" required /></label>
                    <label>Cor / acabamento<select value={selectedColor} onChange={(event) => setSelectedColor(event.target.value)}>{selectedProduct.colors.map((color) => <option key={color}>{color}</option>)}</select></label>
                    <label>Quantidade<input name="quantity" type="number" min="1" defaultValue="1" required /></label>
                    <label>Observações<textarea name="notes" rows={2} placeholder="Algum detalhe especial?" /></label>
                    <button className="button button-purple form-submit" type="submit">Enviar pedido de reserva <ArrowRight size={16} /></button>
                    <small className="form-privacy">A reserva não gera cobrança. Confirmaremos tudo com você.</small>
                  </form>
                </>
              ) : (
                <>
                  <span className="eyebrow"><span className="eyebrow-dot" /> {selectedProduct.category}</span><h2 id="modal-title">{selectedProduct.name}</h2><p className="modal-description">{selectedProduct.description}</p>
                  <div className="modal-specs"><div><small>Material</small><strong>{selectedProduct.material}</strong></div><div><small>Tamanho aprox.</small><strong>{selectedProduct.size}</strong></div><div><small>Produção</small><strong>{selectedProduct.leadTime}</strong></div></div>
                  <label className="color-label">Escolha a cor / acabamento<select value={selectedColor} onChange={(event) => setSelectedColor(event.target.value)}>{selectedProduct.colors.map((color) => <option key={color}>{color}</option>)}</select></label>
                  <div className="modal-price"><span>Valor da peça</span><strong>{money(selectedProduct.price)}</strong></div>
                  <a className="button button-whatsapp" href={whatsappUrl(selectedProduct)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Pedir pelo WhatsApp <ArrowUpRight size={16} /></a>
                  <button className="button button-outline" onClick={() => setReservationOpen(true)}>Reservar / encomendar no site <ArrowRight size={16} /></button>
                  <small className="modal-footnote">Pagamento combinado após confirmação do pedido.</small>
                </>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  )
}

export default App
