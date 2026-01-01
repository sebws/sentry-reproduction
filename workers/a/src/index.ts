import * as Sentry from '@sentry/cloudflare';

export default Sentry.withSentry(
	(env: Env) => ({
		dsn: 'https://examplePublicKey@o0.ingest.sentry.io/0',
	}),
	{
		async fetch(request, env, ctx): Promise<Response> {
			console.log('I will cause "RangeError: Maximum call stack size exceeded"');
			return new Response('Hello World!');
		},
	} satisfies ExportedHandler<Env>
);
