// Dados de contato da Eco Wood Soul. Edite aqui para atualizar o site inteiro.
// Campos vazios ficam escondidos na página.
export const contato = {
  // WhatsApp do Clóvis. Pode escrever com DDD, espaços ou traços: o site ajusta para o formato do wa.me.
  whatsapp: "48 99190-9737",
  instagram: "https://www.instagram.com/ecowoodsoul",
  facebook: "https://www.facebook.com/ecowoodsoul.ews",
  email: "ecowoodsoul@gmail.com",
  endereco: "Rua Constância Pereira Demétrio, 110 – Areias",
  cidade: "Garopaba - SC", // Ex.: "Garopaba – SC"
  cep: "88499-000",
};

// Converte "048 99190-9737" ou "(48) 99190-9737" em "5548991909737".
export function whatsappNumero(valor = contato.whatsapp) {
  let digitos = valor.replace(/\D/g, "").replace(/^0+/, "");
  if (digitos && !digitos.startsWith("55")) digitos = `55${digitos}`;
  return digitos;
}

export function whatsappUrl(message: string) {
  const numero = whatsappNumero();
  if (!numero) return "#contato";
  return `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
}

export function enderecoCompleto() {
  return [contato.endereco, contato.cidade, contato.cep && `CEP ${contato.cep}`].filter(Boolean).join(" · ");
}
