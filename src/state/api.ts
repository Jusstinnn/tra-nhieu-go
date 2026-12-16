export async function request<T>(action:string,params:object={}):Promise<T>{
  const res=await fetch('/api/tour',{method:'POST',headers:{'Content-Type':'application/json','X-Tour':'1'},
    body:JSON.stringify({...params,action}),signal:AbortSignal.timeout(18000)})
  const result=await res.json()
  if(!res.ok) throw Error(result.error||'offline')
  return result
}
const errors:Record<string,[string,string]>={
  denied:['Access denied or expired. Sign in or pair the station again.','Quyền truy cập không hợp lệ hoặc đã hết hạn. Hãy đăng nhập hoặc ghép nối lại.'],
  invalid:['Invalid request or code. Check the details.','Yêu cầu hoặc mã không hợp lệ. Vui lòng kiểm tra lại.'],
  session:['Allow cookies in this browser and refresh to continue.','Cho phép cookie rồi tải lại để tiếp tục.'],
  inactive:['Station closed. Choose another stop for now.','Điểm đang đóng. Hãy chọn điểm khác.'],
  code:['Code does not match this stop today. Check the station and date.','Mã không khớp với điểm này hôm nay. Kiểm tra điểm và ngày.'],
  learn:['Finish the activity for this explorer in this browser first.','Hoàn thành hoạt động của nhân vật trong trình duyệt này trước.'],
  retry:['Try again. Use the guidance and drawings for a clue.','Hãy thử lại. Xem phần hướng dẫn và hình minh họa để tìm gợi ý.'],
  claimed:['Already redeemed. No second claim allowed.','Đã đổi quà. Không được đổi lần nữa.'],
  expired:['This reward has expired.','Mã đổi quà đã hết hạn.'],
  translation:['Enter both languages for each edited field.','Nhập cả hai ngôn ngữ cho mỗi mục.'],
  changed:['Settings changed. Reload before editing again.','Cài đặt đã thay đổi. Tải lại trước khi chỉnh sửa.'],
  camera:['Camera unavailable. Allow camera access or type the code.','Không mở được máy ảnh. Hãy cấp quyền hoặc nhập mã.'],
  offline:['Cannot reach the server. Check your connection and retry.','Không thể kết nối máy chủ. Kiểm tra mạng rồi thử lại.'],
}
export const message=(err:unknown,locale:string)=>(errors[err instanceof Error?err.message:String(err)]||errors.offline)[locale==='en'?0:1]
