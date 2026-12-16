// Dados de contato da Eco Wood Soul. Edite aqui para atualizar o site inteiro.
// Campos vazios ficam escondidos na página.
export const contato = {
  // WhatsApp do Clóvis: só números, com 55 + DDD. Ex.: "5548999999999".
  // Se ficar vazio, usa a variável NEXT_PUBLIC_WHATSAPP_NUMBER do build.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || " 048991909737",
  instagram: "https://www.instagram.com/ecowoodsoul?fqnt=eTV3ZXZ4cm0xeGFp", // Ex.: "https://www.instagram.com/ecowoodsoul"
  facebook: "https://www.facebook.com/ecowoodsoul.ews", // Ex.: "https://www.facebook.com/ecowoodsoul"
  email: "ecowoodsoul@gmail.com",
  endereco: "Rua Constância Pereira Demétrio, 110 – Areias",
  cidade: "Garopaba - SC", // Ex.: "Garopaba – SC"
  cep: "88499-000",
};

export function whatsappUrl(message: string) {
  if (!contato.whatsapp) return "#contato";
  return `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function enderecoCompleto() {
  return [contato.endereco, contato.cidade, contato.cep && `CEP ${contato.cep}`].filter(Boolean).join(" · ");
}
