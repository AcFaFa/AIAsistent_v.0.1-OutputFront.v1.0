import yaml from "js-yaml";

export async function loadYaml(path) {
  // path contoh: "/config/theme/default.yaml"
  const res = await fetch(path + "?raw");
  if (!res.ok) {
    throw new Error(`Failed to fetch ${path}: ${res.status} ${res.statusText}`);
  }
  const text = await res.text();
  return yaml.load(text);
}