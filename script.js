// Lấy các phần tử HTML

let titleInput = document.getElementById("titleInput");

let contentInput = document.getElementById("contentInput");

let previewTitle = document.getElementById("previewTitle");

let previewContent = document.getElementById("previewContent");

let saveButton = document.getElementById("saveButton");


// Khi người dùng gõ tiêu đề

titleInput.oninput = function(){

    previewTitle.innerText = titleInput.value;

}


// Khi người dùng gõ nội dung

contentInput.oninput = function(){

    previewContent.innerText = contentInput.value;

}


// Khi bấm nút Save

saveButton.onclick = function(){

    alert("Đã lưu thành công!");

}