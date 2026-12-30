function compareValues(a, b, direction) {
  let result;

  if (typeof a === "number" && typeof b === "number") {
    result = a - b;
  } else {
    result = String(a ?? "").localeCompare(String(b ?? ""), "id", {
      numeric: true,
    });
  }

  return direction === "desc" ? -result : result;
}

// BUBBLE SORT
export function bubbleSort(data, key, direction = "asc") {
  const result = [...data];

  for (let i = 0; i < result.length - 1; i++) {
    let swapped = false;

    for (let j = 0; j < result.length - 1 - i; j++) {
      const comparison = compareValues(
        result[j][key],
        result[j + 1][key],
        direction,
      );

      if (comparison > 0) {
        const temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;

        swapped = true;
      }
    }

    // Berhenti jika tidak ada pertukaran
    if (!swapped) break;
  }

  return result;
}

// SELECTION SORT
export function selectionSort(data, key, direction = "asc") {
  const result = [...data];

  for (let i = 0; i < result.length - 1; i++) {
    let selectedIndex = i;

    for (let j = i + 1; j < result.length; j++) {
      const comparison = compareValues(
        result[j][key],
        result[selectedIndex][key],
        direction,
      );

      if (comparison < 0) {
        selectedIndex = j;
      }
    }

    if (selectedIndex !== i) {
      const temp = result[i];
      result[i] = result[selectedIndex];
      result[selectedIndex] = temp;
    }
  }

  return result;
}

// PEMILIH METODE PENGURUTAN
export function manualSort(data, method, key, direction = "asc") {
  if (method === "bubble") {
    return bubbleSort(data, key, direction);
  }

  if (method === "selection") {
    return selectionSort(data, key, direction);
  }

  return [...data];
}
