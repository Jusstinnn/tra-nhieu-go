import type { Locale, Persona } from '../../state/types'
export const profiles: Record<Persona, Record<Locale,[string,string,string]>> = {
  sightseer:{
    en:['Sightseer','Discover and capture.','Follow the colours of fishing nets, woven patterns and the changing riverbank.'],
    vi:['Người ngắm cảnh','Khám phá và ghi lại.','Ngắm sắc màu của lưới cá, hoa văn đan và cảnh ven sông.'],
  },
  craft_explorer:{
    en:['Craft Explorer','Learn and create.','Follow illustrated craft steps. Try a sample only when invited and supervised.'],
    vi:['Người khám phá nghề','Học hỏi và sáng tạo.','Theo dõi minh họa từng bước. Chỉ thực hành khi được mời và hướng dẫn.'],
  },
}
