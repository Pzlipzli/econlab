import {t} from '../i18n.js'

export function tutorMessage(code) {
  const messages = {
    provider:['请选择服务商。','Choose a provider.'],
    key:['请填写有效的个人 API 密钥。','Enter a valid personal API key.'],
    wrongKey:['密钥前缀与服务商不符，未发出请求。','Key prefix does not match the provider. Nothing sent.'],
    model:['请核对模型 ID 和账户的模型权限。','Check the model ID and your account’s access.'],
    secret:['请从提问或模型名称中移除密钥。','Remove API keys from the question or model ID.'],
    network:['浏览器无法直连。请检查网络和服务商的跨域权限。','Cannot connect. Check network access and the provider’s browser (CORS) policy.'],
    invalid:['模型或请求参数不受支持，请核对模型 ID。','Unsupported model or parameters. Check the model ID.'],
    auth:['密钥验证失败，请检查服务商和密钥。','Authentication failed. Check the provider and key.'],
    balance:['账户额度不足。','Insufficient credit.'],
    forbidden:['服务商拒绝访问，请核对地区、账户和模型权限。','Access denied. Check provider region, account and model permissions.'],
    limit:['请求过于频繁或额度已用完。','Rate or quota limit reached.'],
    service:['服务商暂时无法响应，请稍后再试。','Service unavailable. Try again later.'],
    size:['请求太长，请清空对话后重试。','Request too long. Clear the conversation and try again.'],
    truncated:['回答超出长度限制，请缩小问题范围或更换模型。','Answer cut short. Ask a narrower question or change models.'],
    empty:['没有收到可显示的文字，请检查模型设置。','No usable text received. Check the model settings.'],
    timeout:['等待超时，已停止请求。','Request timed out.'],
    rejected:['服务商未接受这次请求。','The provider declined this request.']
  }
  return t(...(messages[code] || messages.rejected))
}
