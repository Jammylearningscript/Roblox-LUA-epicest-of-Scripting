import React from "react"
import { Box, Flex, Heading, Icon, List, Text, VStack, Alert } from "@chakra-ui/react"
import { Tabs } from "@chakra-ui/react"
import {
  StepsRoot,
  StepsList,
  StepsItem,
} from "@/components/ui/steps"
import {
  LuBox,
  LuDatabase,
  LuPuzzle,
  LuCog,
  LuCpu,
  LuSignal,
  LuChartNetwork,
  LuBinary,
  LuLightbulb,
  LuBookOpen,
  LuCode,
  LuCircleCheck,
} from "react-icons/lu"
import type { Topic } from "@/data/topics"
import { CodeBlock } from "./CodeBlock"

const iconMap: Record<string, React.ElementType> = {
  LuBox,
  LuDatabase,
  LuPuzzle,
  LuCog,
  LuCpu,
  LuSignal,
  LuChartNetwork,
  LuBinary,
}

const difficultyColor: Record<string, string> = {
  Beginner: "green",
  Intermediate: "orange",
  Advanced: "red",
}

interface TopicViewerProps {
  topic: Topic
  onVisited: (id: string) => void
}

export function TopicViewer({ topic, onVisited }: TopicViewerProps) {
  const IconComponent = iconMap[topic.iconName] || LuBox

  // Mark as visited on mount
  React.useEffect(() => {
    onVisited(topic.id)
  }, [topic.id, onVisited])

  return (
    <Box
      flex="1"
      h="100vh"
      overflowY="auto"
      bg="bg"
      animationName="fade-in"
      animationDuration="moderate"
    >
      {/* Hero Header */}
      <Box
        px={{ base: "6", lg: "10" }}
        pt="8"
        pb="6"
        borderBottomWidth="1px"
        borderColor="border"
        bg="bg.panel"
      >
        <Flex align="center" gap="4" mb="4">
          <Flex
            w="12"
            h="12"
            borderRadius="lg"
            bg={`${topic.colorPalette}.100`}
            color={`${topic.colorPalette}.600`}
            _dark={{
              bg: `${topic.colorPalette}.900`,
              color: `${topic.colorPalette}.300`,
            }}
            align="center"
            justify="center"
            flexShrink={0}
          >
            <Icon fontSize="2xl">
              <IconComponent />
            </Icon>
          </Flex>
          <Box>
            <Heading size="lg" color="fg" lineHeight="short">
              {topic.title}
            </Heading>
            <Flex gap="2" mt="1" align="center">
              <Box
                fontSize="xs"
                px="2"
                py="0.5"
                borderRadius="md"
                bg={`${difficultyColor[topic.difficulty]}.100`}
                color={`${difficultyColor[topic.difficulty]}.700`}
                _dark={{
                  bg: `${difficultyColor[topic.difficulty]}.900`,
                  color: `${difficultyColor[topic.difficulty]}.300`,
                }}
                fontWeight="semibold"
              >
                {topic.difficulty}
              </Box>
              <Text fontSize="sm" color="fg.muted">
                {topic.shortDescription}
              </Text>
            </Flex>
          </Box>
        </Flex>
      </Box>

      {/* Tabbed Content */}
      <Box px={{ base: "6", lg: "10" }} py="6">
        <Tabs.Root
          defaultValue="beginner"
          variant="subtle"
          colorPalette={topic.colorPalette}
        >
          <Tabs.List mb="6">
            <Tabs.Trigger value="beginner">
              <Icon fontSize="sm" mr="1.5">
                <LuLightbulb />
              </Icon>
              Beginner
            </Tabs.Trigger>
            <Tabs.Trigger value="indepth">
              <Icon fontSize="sm" mr="1.5">
                <LuBookOpen />
              </Icon>
              In-Depth
            </Tabs.Trigger>
            <Tabs.Trigger value="code">
              <Icon fontSize="sm" mr="1.5">
                <LuCode />
              </Icon>
              Code Example
            </Tabs.Trigger>
            <Tabs.Indicator />
          </Tabs.List>

          {/* BEGINNER TAB */}
          <Tabs.Content value="beginner">
            <VStack gap="6" align="stretch">
              {/* Beginner Explanation */}
              <Box>
                <Heading size="md" mb="3" color="fg">
                  What Is This?
                </Heading>
                <Text fontSize="md" lineHeight="tall" color="fg" whiteSpace="pre-line">
                  {topic.beginnerExplanation}
                </Text>
              </Box>

              {/* Analogy Box */}
              <Alert.Root status="info" variant="subtle" borderRadius="lg">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title mb="2">Real-World Analogy</Alert.Title>
                  <Alert.Description fontSize="sm" lineHeight="tall">
                    {topic.analogy}
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>

              {/* Key Concepts */}
              <Box>
                <Heading size="md" mb="3" color="fg">
                  Key Concepts
                </Heading>
                <List.Root gap="2">
                  {topic.keyConcepts.map((concept, i) => (
                    <List.Item key={i}>
                      <List.Indicator asChild color={`${topic.colorPalette}.500`}>
                        <Icon fontSize="sm">
                          <LuCircleCheck />
                        </Icon>
                      </List.Indicator>
                      <Text fontSize="sm" lineHeight="tall" color="fg">
                        {concept}
                      </Text>
                    </List.Item>
                  ))}
                </List.Root>
              </Box>

              {/* When To Use */}
              <Alert.Root status="success" variant="subtle" borderRadius="lg">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title mb="1">When To Use This</Alert.Title>
                  <Alert.Description fontSize="sm" lineHeight="tall">
                    {topic.whenToUse}
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>

              {/* Learning Steps */}
              <Box>
                <Heading size="md" mb="4" color="fg">
                  Learning Path
                </Heading>
                <StepsRoot
                  defaultStep={0}
                  count={topic.steps.length}
                  orientation="vertical"
                  colorPalette={topic.colorPalette}
                >
                  <StepsList>
                    {topic.steps.map((step, index) => (
                      <StepsItem key={index} index={index} title={step} />
                    ))}
                  </StepsList>
                </StepsRoot>
              </Box>
            </VStack>
          </Tabs.Content>

          {/* IN-DEPTH TAB */}
          <Tabs.Content value="indepth">
            <VStack gap="8" align="stretch">
              {topic.inDepthSections.map((section, i) => (
                <Box key={i}>
                  <Flex align="center" gap="2" mb="3">
                    <Flex
                      w="7"
                      h="7"
                      borderRadius="md"
                      bg={`${topic.colorPalette}.100`}
                      color={`${topic.colorPalette}.600`}
                      _dark={{
                        bg: `${topic.colorPalette}.900`,
                        color: `${topic.colorPalette}.300`,
                      }}
                      align="center"
                      justify="center"
                      flexShrink={0}
                    >
                      <Text fontSize="sm" fontWeight="bold">
                        {i + 1}
                      </Text>
                    </Flex>
                    <Heading size="md" color="fg">
                      {section.title}
                    </Heading>
                  </Flex>
                  <Text fontSize="md" lineHeight="tall" color="fg" ml="9">
                    {section.content}
                  </Text>
                </Box>
              ))}

              {/* Key Concepts (In-Depth) */}
              <Box ml="9">
                <Heading size="md" mb="3" color="fg">
                  Summary Points
                </Heading>
                <List.Root gap="2">
                  {topic.keyConcepts.map((concept, i) => (
                    <List.Item key={i}>
                      <List.Indicator asChild color={`${topic.colorPalette}.500`}>
                        <Icon fontSize="sm">
                          <LuCircleCheck />
                        </Icon>
                      </List.Indicator>
                      <Text fontSize="sm" lineHeight="tall" color="fg">
                        {concept}
                      </Text>
                    </List.Item>
                  ))}
                </List.Root>
              </Box>

              {/* When To Use */}
              <Box ml="9">
                <Alert.Root status="success" variant="subtle" borderRadius="lg">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Title mb="1">When To Use This</Alert.Title>
                    <Alert.Description fontSize="sm" lineHeight="tall">
                      {topic.whenToUse}
                    </Alert.Description>
                  </Alert.Content>
                </Alert.Root>
              </Box>
            </VStack>
          </Tabs.Content>

          {/* CODE TAB */}
          <Tabs.Content value="code">
            <VStack gap="6" align="stretch">
              <CodeBlock code={topic.codeExample} language="lua" />

              {/* Code Explanation */}
              <Alert.Root status="info" variant="subtle" borderRadius="lg">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title mb="1">Code Explanation</Alert.Title>
                  <Alert.Description fontSize="sm" lineHeight="tall">
                    {topic.codeExplanation}
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>

              {/* Key Concepts */}
              <Box>
                <Heading size="md" mb="3" color="fg">
                  Key Concepts in This Code
                </Heading>
                <List.Root gap="2">
                  {topic.keyConcepts.map((concept, i) => (
                    <List.Item key={i}>
                      <List.Indicator asChild color={`${topic.colorPalette}.500`}>
                        <Icon fontSize="sm">
                          <LuCircleCheck />
                        </Icon>
                      </List.Indicator>
                      <Text fontSize="sm" lineHeight="tall" color="fg">
                        {concept}
                      </Text>
                    </List.Item>
                  ))}
                </List.Root>
              </Box>
            </VStack>
          </Tabs.Content>
        </Tabs.Root>
      </Box>
    </Box>
  )
}
