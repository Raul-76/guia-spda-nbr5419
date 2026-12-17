export interface NgCityEntry {
  cidade: string
  uf: string
  ng: number
  pagina: string
}

/**
 * Amostra verificada de valores de densidade de descargas atmosféricas para a terra (NG)
 * extraídos diretamente da ABNT NBR 5419-2:2026, Anexo F (normativo), Tabela F.1 (pp. 82–256).
 * Unidade: raios/(km²·ano).
 */
export const NG_SAMPLE_CITIES: NgCityEntry[] = [
  { cidade: 'Aracaju', uf: 'SE', ng: 2, pagina: 'Tab. F.1' },
  { cidade: 'Barra Mansa', uf: 'RJ', ng: 32, pagina: 'Tab. F.1' },
  { cidade: 'Belém', uf: 'PA', ng: 24, pagina: 'Tab. F.1' },
  { cidade: 'Belo Horizonte', uf: 'MG', ng: 14, pagina: 'Tab. F.1' },
  { cidade: 'Boa Vista', uf: 'RR', ng: 10, pagina: 'Tab. F.1' },
  { cidade: 'Brasília', uf: 'DF', ng: 16, pagina: 'Tab. F.1' },
  { cidade: 'Campinas', uf: 'SP', ng: 18, pagina: 'Tab. F.1' },
  { cidade: 'Campo Grande', uf: 'MS', ng: 30, pagina: 'Tab. F.1' },
  { cidade: 'Cuiabá', uf: 'MT', ng: 28, pagina: 'Tab. F.1' },
  { cidade: 'Curitiba', uf: 'PR', ng: 14, pagina: 'Tab. F.1' },
  { cidade: 'Fernando de Noronha', uf: 'PE', ng: 0, pagina: 'Tab. F.1' },
  { cidade: 'Florianópolis', uf: 'SC', ng: 16, pagina: 'Tab. F.1' },
  { cidade: 'Fortaleza', uf: 'CE', ng: 2, pagina: 'Tab. F.1' },
  { cidade: 'Goiânia', uf: 'GO', ng: 16, pagina: 'Tab. F.1' },
  { cidade: 'Guarulhos', uf: 'SP', ng: 22, pagina: 'Tab. F.1' },
  { cidade: 'João Pessoa', uf: 'PB', ng: 2, pagina: 'Tab. F.1' },
  { cidade: 'Joinville', uf: 'SC', ng: 18, pagina: 'Tab. F.1' },
  { cidade: 'Juiz de Fora', uf: 'MG', ng: 30, pagina: 'Tab. F.1' },
  { cidade: 'Londrina', uf: 'PR', ng: 16, pagina: 'Tab. F.1' },
  { cidade: 'Macapá', uf: 'AP', ng: 6, pagina: 'Tab. F.1' },
  { cidade: 'Maceió', uf: 'AL', ng: 2, pagina: 'Tab. F.1' },
  { cidade: 'Manaus', uf: 'AM', ng: 32, pagina: 'Tab. F.1' },
  { cidade: 'Natal', uf: 'RN', ng: 2, pagina: 'Tab. F.1' },
  { cidade: 'Palmas', uf: 'TO', ng: 26, pagina: 'Tab. F.1' },
  { cidade: 'Porto Alegre', uf: 'RS', ng: 14, pagina: 'Tab. F.1' },
  { cidade: 'Porto Velho', uf: 'RO', ng: 18, pagina: 'Tab. F.1' },
  { cidade: 'Recife', uf: 'PE', ng: 2, pagina: 'Tab. F.1' },
  { cidade: 'Ribeirão Preto', uf: 'SP', ng: 16, pagina: 'Tab. F.1' },
  { cidade: 'Rio Branco', uf: 'AC', ng: 14, pagina: 'Tab. F.1' },
  { cidade: 'Rio de Janeiro', uf: 'RJ', ng: 20, pagina: 'Tab. F.1' },
  { cidade: 'Salvador', uf: 'BA', ng: 4, pagina: 'Tab. F.1' },
  { cidade: 'Santos', uf: 'SP', ng: 18, pagina: 'Tab. F.1' },
  { cidade: 'São Borja', uf: 'RS', ng: 32, pagina: 'Tab. F.1' },
  { cidade: 'São José dos Campos', uf: 'SP', ng: 20, pagina: 'Tab. F.1' },
  { cidade: 'São Luís', uf: 'MA', ng: 12, pagina: 'Tab. F.1' },
  { cidade: 'São Paulo', uf: 'SP', ng: 22, pagina: 'Tab. F.1' },
  { cidade: 'Sorocaba', uf: 'SP', ng: 16, pagina: 'Tab. F.1' },
  { cidade: 'Teresina', uf: 'PI', ng: 12, pagina: 'Tab. F.1' },
  { cidade: 'Uberlândia', uf: 'MG', ng: 20, pagina: 'Tab. F.1' },
  { cidade: 'Vitória', uf: 'ES', ng: 6, pagina: 'Tab. F.1' },
]
