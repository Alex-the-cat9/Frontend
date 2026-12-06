let fruteria = {manzanas:1, bananos:1, peras:2};
for (const [key, value] of Object.entries(fruteria)) {
    console.log("ay", value, key, "en la fruteria");
}