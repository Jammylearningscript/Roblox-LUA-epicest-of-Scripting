import { Box, Flex, Text } from "@chakra-ui/react"
import { Clipboard } from "@chakra-ui/react"
import { LuCopy, LuCheck } from "react-icons/lu"

interface CodeBlockProps {
  code: string
  language?: string
}

export function CodeBlock({ code, language = "lua" }: CodeBlockProps) {
  return (
    <Box
      borderRadius="lg"
      borderWidth="1px"
      borderColor="border"
      overflow="hidden"
      bg="bg.subtle"
    >
      <Flex
        px="4"
        py="2"
        bg="bg.muted"
        borderBottomWidth="1px"
        borderColor="border"
        align="center"
        justify="space-between"
      >
        <Text fontSize="xs" fontWeight="medium" color="fg.muted" textTransform="uppercase" letterSpacing="wide">
          {language}
        </Text>
        <Clipboard.Root value={code}>
          <Clipboard.Trigger
            asChild
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              padding: "2px 8px",
              borderRadius: "4px",
              fontSize: "12px",
              cursor: "pointer",
              background: "transparent",
              border: "none",
              color: "var(--chakra-colors-fg-muted)",
            }}
          >
            <Clipboard.Indicator>
              {({ copied }) => (copied ? <LuCheck size={14} /> : <LuCopy size={14} />)}
            </Clipboard.Indicator>
            <Clipboard.CopyText />
          </Clipboard.Trigger>
        </Clipboard.Root>
      </Flex>
      <Box p="4" overflowX="auto">
        <Box
          as="pre"
          fontFamily="mono"
          fontSize="sm"
          lineHeight="tall"
          color="fg"
          whiteSpace="pre"
          m="0"
        >
          {code}
        </Box>
      </Box>
    </Box>
  )
}
