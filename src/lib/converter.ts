import yaml from 'js-yaml';

export type ConversionDirection = 'yaml-to-json' | 'json-to-yaml';

export function convertYamlToJson(yamlStr: string): string {
  try {
    const parsed = yaml.load(yamlStr);
    return JSON.stringify(parsed, null, 2);
  } catch (e) {
    throw new Error(`YAML 解析错误: ${e instanceof Error ? e.message : '未知错误'}`);
  }
}

export function convertJsonToYaml(jsonStr: string): string {
  try {
    const parsed = JSON.parse(jsonStr);
    return yaml.dump(parsed, {
      indent: 2,
      lineWidth: -1,
      noRefs: true,
      sortKeys: false,
    });
  } catch (e) {
    throw new Error(`JSON 解析错误: ${e instanceof Error ? e.message : '未知错误'}`);
  }
}

export function convert(input: string, direction: ConversionDirection): string {
  if (!input.trim()) {
    return '';
  }

  if (direction === 'yaml-to-json') {
    return convertYamlToJson(input);
  } else {
    return convertJsonToYaml(input);
  }
}