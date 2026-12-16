import type { Mission, MissionId } from '../../state/types'

export const missions: Record<MissionId, Mission> = {
  nets: {
    id: 'nets', title: { en: 'Fishnet making', vi: 'Đan lưới' }, rewardName: { en: 'Net Pattern', vi: 'Mắt lưới' },
    mapPosition: { x: 23, y: 24 },
    story: { en: 'A fishing net begins with a strand of twine. Knots join the strands into a mesh that fishers can mend one opening at a time.', vi: 'Từ những sợi dây, người đan thắt nút thành từng mắt lưới. Người đánh cá có thể vá riêng từng mắt bị rách.' },
    safety: { en: 'Leave working nets in place. Ask before taking photos of people.', vi: 'Hãy để nguyên lưới đang dùng. Xin phép trước khi chụp ảnh người dân.' },
    steps: [{en:'Tie around a strand',vi:'Thắt quanh sợi'},{en:'Match the next opening',vi:'Canh mắt kế tiếp'},{en:'Mend the gap with a knot',vi:'Thắt nút vá chỗ rách'}],
    context: {en:'The fieldwork notes describe visitors photographing colourful nets and some visitors learning a small part of a craft directly from an artisan.',vi:'Ghi nhận thực địa cho thấy có khách chụp ảnh lưới nhiều màu, và có khách học một thao tác thủ công trực tiếp từ nghệ nhân.'},
    instructions: {
      sightseer: {
        activity: { en: 'Frame two contrasting colours in the hanging nets. Follow one strand until it meets another.', vi: 'Chọn hai màu tương phản trên lưới. Dõi theo một sợi đến chỗ giao với sợi khác.' },
        question: { en: 'What repeats across the coloured strands?', vi: 'Chi tiết nào lặp lại trên các sợi dây màu?' },
        choices: [{ en: 'Solid bands of fabric', vi: 'Các dải vải kín' }, { en: 'Open mesh shapes', vi: 'Các mắt lưới' }],
        explanation: {en:'Openings let water through while the mesh holds a catch.',vi:'Nước đi qua mắt lưới, còn lưới giữ cá.'},
      },
      craft_explorer: {
        activity: { en: 'Trace a single knot on screen. If an artisan invites you, learn a simple knot on spare twine with their guidance.', vi: 'Quan sát một nút thắt trong hình. Nếu được nghệ nhân mời, hãy tập thắt nút bằng dây thừa theo hướng dẫn.' },
        question: { en: 'What holds two strands together?', vi: 'Điều gì giữ hai sợi dây với nhau?' },
        choices: [{ en: 'A knot', vi: 'Nút thắt' }, { en: 'The colour of the twine', vi: 'Màu của dây' }],
        explanation: {en:'A new knot anchors the repair to an intact strand.',vi:'Nút mới nối phần vá với sợi còn nguyên.'},
      },
    },
  },
  mats: {
    id: 'mats', title: { en: 'Sedge weaving', vi: 'Dệt chiếu cói' }, rewardName: { en: 'Woven Fan', vi: 'Quạt đan' },
    mapPosition: { x: 67, y: 23 },
    story: { en: 'Weavers cross plant fibres in repeated rows to form a mat. A change in colour or spacing turns those rows into a pattern.', vi: 'Người dệt đan các sợi cói thành từng hàng để tạo mặt chiếu. Thay đổi màu hoặc khoảng cách sẽ tạo nên hoa văn.' },
    safety: { en: 'Watch from a respectful distance. Leave the loom and tools to the weaver.', vi: 'Hãy quan sát từ khoảng cách phù hợp. Để người dệt sử dụng khung và dụng cụ.' },
    steps: [{en:'Dry and sort sedge',vi:'Phơi và chọn cói'},{en:'Weave over and under',vi:'Đan lên rồi xuống'},{en:'Repeat rows into a mat',vi:'Lặp hàng thành chiếu'}],
    context: {en:'The team saw woven fans and coasters. The fieldwork reported that older mat weavers had difficulty finding buyers.',vi:'Nhóm đã thấy quạt đan và đế lót ly. Theo ghi nhận thực địa, một số người dệt chiếu lớn tuổi gặp khó khăn khi tìm người mua.'},
    instructions: {
      sightseer: {
        activity: { en: 'Find a stripe on the mat and follow it across the weave. Compare its colours with the coaster diagram.', vi: 'Tìm một sọc trên chiếu và dõi theo đường dệt. So sánh màu với hình đế lót ly.' },
        question: { en: 'What makes a stripe stand out?', vi: 'Điều gì làm sọc nổi bật?' },
        choices: [{ en: 'A change in colour', vi: 'Sự đổi màu' }, { en: 'A loose knot in a net', vi: 'Một nút lưới lỏng' }],
        explanation: {en:'Repeating coloured rows creates a pattern even on a small coaster.',vi:'Các hàng màu lặp lại tạo hoa văn ngay cả trên đế lót ly nhỏ.'},
      },
      craft_explorer: {
        activity: { en: 'Trace one strip over and under the others. Try one row only on an invited, supervised sample.', vi: 'Dõi theo một sợi lên rồi xuống qua các sợi khác. Chỉ thử trên mẫu khi được mời và hướng dẫn.' },
        question: { en: 'How do you interlace a strip?', vi: 'Bạn đan xen một sợi bằng cách nào?' },
        choices: [{ en: 'Stack strips in a pile', vi: 'Xếp sợi thành chồng' }, { en: 'Pass over and under', vi: 'Luồn lên rồi xuống' }],
        explanation: {en:'Alternating crossings hold the plant fibres together.',vi:'Các lượt đan xen giúp giữ sợi cói với nhau.'},
      },
    },
  },
  boats: {
    id: 'boats', title: { en: 'Basket boats', vi: 'Thuyền thúng' }, rewardName: { en: 'Basket Boat', vi: 'Thuyền thúng' },
    mapPosition: { x: 34, y: 73 },
    story: { en: 'Boat makers weave strips of bamboo into a round hull and seal it to keep water out. Look for the line where the woven sides meet the rim.', vi: 'Thợ đan ghép nan tre thành thân thúng tròn rồi trét kín để chống thấm. Hãy tìm chỗ mặt đan gặp vành thúng.' },
    safety: { en: 'Stay on dry land. Do not board a boat or enter a workshop without permission.', vi: 'Hãy ở trên bờ. Không lên thuyền hoặc vào xưởng khi chưa được phép.' },
    steps: [{en:'Cross bamboo strips',vi:'Đan chéo nan tre'},{en:'Shape the curved hull',vi:'Tạo thân thúng cong'},{en:'Fit the rim and seal',vi:'Lắp vành và trét kín'}],
    context: {en:'Fishers use these small boats on the water. One boat-making family had no identified successor to carry on the craft.',vi:'Ngư dân dùng thuyền thúng để đánh bắt. Một gia đình làm thúng chưa xác định được người kế nghiệp.'},
    instructions: {
      sightseer: {
        activity: { en: 'Trace the rim in the illustration. Compare its silhouette with a long boat that narrows at each end.', vi: 'Dõi theo vành thúng trong hình. So sánh với dáng thuyền dài và thuôn ở hai đầu.' },
        question: { en: 'What shape would you see from above?', vi: 'Nhìn từ trên xuống, bạn thấy hình gì?' },
        choices: [{ en: 'A long, pointed oval', vi: 'Hình bầu dục dài nhọn' }, { en: 'A circle', vi: 'Hình tròn' }],
        explanation: {en:'The rim holds the circular form of the fishing boat.',vi:'Vành giữ dáng tròn của thuyền đánh cá.'},
      },
      craft_explorer: {
        activity: { en: 'Look for crossing strips near the rim. Follow the steps from flat weave to curved hull to rim.', vi: 'Tìm chỗ các nan giao nhau gần vành. Theo dõi từ mặt đan phẳng đến thân thúng cong rồi đến vành.' },
        question: { en: 'What forms the woven hull?', vi: 'Thân thúng được đan từ gì?' },
        choices: [{ en: 'Flexible bamboo strips', vi: 'Nan tre dẻo' }, { en: 'Solid wooden planks', vi: 'Ván gỗ nguyên tấm' }],
        explanation: {en:'Narrow strips bend into the hull before the rim is fitted.',vi:'Nan mảnh uốn thành thân thúng trước khi lắp vành.'},
      },
    },
  },
  palms: {
    id: 'palms', title: { en: 'Nipa palm forest', vi: 'Rừng dừa nước' }, rewardName: { en: 'Palm Leaf', vi: 'Lá dừa nước' },
    mapPosition: { x: 78, y: 66 },
    story: { en: 'Residents describe the forest as a nursery for fish. At the water’s edge, the palms connect river life with the livelihoods of fishing families.', vi: 'Người dân kể rằng rừng dừa nước là nơi nuôi dưỡng cá con. Ven bờ, những bụi dừa gắn kết đời sống dưới sông với sinh kế của gia đình làm nghề cá.' },
    safety: { en: 'Stay on public paths, keep your distance from wildlife and leave leaves intact.', vi: 'Đi trên lối công cộng, giữ khoảng cách với động vật và không ngắt lá.' },
    steps: [{en:'Fronds shade the bank',vi:'Tàu lá che bờ'},{en:'Young fish find shelter',vi:'Cá con trú ẩn'},{en:'Dried leaves can cover roofs',vi:'Lá khô có thể lợp nhà'}],
    context: {en:'Residents reported pressure from changing weather and harmful fishing practices. Roof thatch and woven baskets are regional examples of leaf use, pending local confirmation.',vi:'Người dân chia sẻ về áp lực do thời tiết thay đổi và cách đánh bắt gây hại. Lợp mái và đan giỏ là ví dụ trong khu vực, cần xác nhận tại địa phương.'},
    instructions: {
      sightseer: {
        activity: { en: 'Find a natural frame for the water. Notice how the palm fronds curve inward from each bank.', vi: 'Tìm khung cảnh tự nhiên bao quanh mặt nước. Chú ý những tàu lá cong vào từ hai bờ.' },
        question: { en: 'What frames the view of the channel?', vi: 'Điều gì tạo khung cảnh cho dòng nước?' },
        choices: [{ en: 'Arching palm leaves', vi: 'Tàu lá dừa uốn cong' }, { en: 'Rows of fishing nets', vi: 'Những hàng lưới cá' }],
        explanation: {en:'The leaves shade the river edge where young fish shelter.',vi:'Lá che mát ven sông nơi cá con trú ẩn.'},
      },
      craft_explorer: {
        activity: {en:'Trace a frond from the riverbank to the roof diagram. Find where each row overlaps the one below.',vi:'Dõi theo tàu lá từ bờ sông tới hình mái nhà. Tìm chỗ mỗi hàng lá chồng lên hàng dưới.'},
        question: {en:'Which technique forms the roof covering?',vi:'Cách nào tạo lớp phủ mái nhà?'},
        choices: [{en:'Tying fishing line',vi:'Buộc dây câu'}, {en:'Layering dried leaves',vi:'Xếp chồng lá khô'}],
        explanation: {en:'Dried fronds overlap as thatch. Narrow strips can also be woven into a basket.',vi:'Tàu lá khô xếp chồng để lợp mái. Lá nhỏ cũng có thể đan thành giỏ.'},
      },
    },
  },
}
