export const printBarcode = (
  barcodeElement: HTMLElement,
  token: string,
  options?: {
    onSuccess?: () => void;
    onError?: () => void;
  }
) => {
  const svg =
    barcodeElement.querySelector("svg");

  if (!svg) {
    throw new Error(
      "Barcode tidak ditemukan."
    );
  }

  const serializer =
    new XMLSerializer();

  const svgString =
    serializer.serializeToString(svg);

  const printWindow =
    window.open(  
      "",
      "_blank",
      "width=700,height=600"
    );

  if (!printWindow) {
  options?.onError?.();

  throw new Error(
    "Gagal membuka jendela print."
  );
}

  printWindow.document.write(`
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Barcode Undangan</title>

<style>
body{
margin:0;
padding:40px;

display:flex;
justify-content:center;
align-items:center;

height:100vh;

background:#fff;

font-family:Arial,sans-serif;
}

.wrapper{
text-align:center;
}

svg{
max-width:100%;
height:auto;
}

h2{
margin-top:20px;
font-size:18px;
letter-spacing:2px;
}
</style>

</head>

<body>

<div class="wrapper">

${svgString}

<h2>${token}</h2>

</div>

<script>
window.onload = function () {
  try {
    options?.onSuccess?.();
    window.print();

    if (window.opener) {
      // tidak melakukan apa-apa,
      // hanya menjaga kompatibilitas browser
    }

    ${
      ""
    }
  } catch (e) {}

  window.onafterprint = function () {
    window.close();
  };
};
</script>

</body>

</html>
`);

  printWindow.document.close();
};